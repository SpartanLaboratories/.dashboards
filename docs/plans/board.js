/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "generated": "2026-12-29T22:27:12Z",
  "asOf": "2026-12-29",
  "tree": {
    "ref": "main",
    "sha": "ed821fd"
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
    },
    {
      "slug": "dashboards-js-board-definitions",
      "name": "Board definitions",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-board-definitions/index.html"
    },
    {
      "slug": "dashboards-js-tooling",
      "name": "Tooling",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-tooling/index.html"
    },
    {
      "slug": "dashboards-js-preview",
      "name": "Preview",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-preview/index.html"
    },
    {
      "slug": "dashboards-js-elements",
      "name": "Elements",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-elements/index.html"
    }
  ],
  "groups": [
    {
      "key": "1",
      "issue": 1,
      "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
      "board": "1-contract-and-dashboards-js/dashboard.html"
    },
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 1,
      "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
      "state": "OPEN",
      "created": "2026-12-20",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "1-contract-and-dashboards-js/dashboard.html",
      "folder": "1-contract-and-dashboards-js/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "9 of 10 units landed; #13 complete, awaiting its landing.",
      "since": "2026-12-20T01:34:57Z",
      "updated": "2026-12-29T20:35:21Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 9,
        "total": 10
      },
      "active": false,
      "chain": {
        "total": 10,
        "landed": 9,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 13,
            "slug": "js-first-release",
            "step": "document"
          }
        ],
        "next": null,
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
            "state": "done"
          },
          {
            "n": 4,
            "issue": 7,
            "name": "The plain HTML preview",
            "state": "done"
          },
          {
            "n": 5,
            "issue": 8,
            "name": "The repository work board's JavaScript definition",
            "state": "done"
          },
          {
            "n": 6,
            "issue": 9,
            "name": "The org work board's JavaScript definition",
            "state": "done"
          },
          {
            "n": 7,
            "issue": 10,
            "name": "The issue and tracking boards in JavaScript: the board itself",
            "state": "done"
          },
          {
            "n": 8,
            "issue": 11,
            "name": "The issue and tracking boards in JavaScript: the remaining Tabs",
            "state": "done"
          },
          {
            "n": 9,
            "issue": 12,
            "name": "The tooling and the built file",
            "state": "done"
          },
          {
            "n": 10,
            "issue": 13,
            "name": "Module 1's first release",
            "state": "current"
          }
        ]
      },
      "systemName": "contract, dashboards-js, Preview, Tooling",
      "run": null,
      "group": "1",
      "order": 0
    },
    {
      "issue": 4,
      "title": "The repository and the JavaScript package",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 5,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-20T23:02:08Z",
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
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-20T14:07:30Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 15,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T19:20:10Z",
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
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 5,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-20T23:02:08Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 8,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T00:59:54Z",
          "hold": "enables"
        },
        {
          "issue": 7,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T17:20:33Z",
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/6-js-elements/dashboard.html",
      "folder": "1-contract-and-dashboards-js/6-js-elements/",
      "branch": null,
      "system": "dashboards-js",
      "step": "landed",
      "detail": "Landed in PR #39.",
      "since": "2026-12-22T19:24:57Z",
      "updated": "2026-12-22T19:24:57Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 39,
        "merge": "58e74a68e06e345a8272b4b0446dcf01cae05737",
        "version": null,
        "date": "2026-12-22"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "dashboards-js",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-20T23:06:42Z",
            "to": "2026-12-22T04:16:32Z",
            "ms": 104990000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-22T14:35:56Z",
            "to": "2026-12-22T14:38:35Z",
            "ms": 159000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-22T14:38:35Z",
            "to": "2026-12-22T15:09:25Z",
            "ms": 1850000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-22T15:09:25Z",
            "to": "2026-12-22T16:01:07Z",
            "ms": 3102000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-22T16:01:07Z",
            "to": "2026-12-22T16:01:07Z",
            "ms": 0
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-22T16:01:07Z",
            "to": "2026-12-22T16:45:05Z",
            "ms": 2638000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T16:45:05Z",
            "to": "2026-12-22T16:55:36Z",
            "ms": 631000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T16:55:36Z",
            "to": "2026-12-22T17:06:30Z",
            "ms": 654000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T17:06:30Z",
            "to": "2026-12-22T17:16:15Z",
            "ms": 585000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T17:16:15Z",
            "to": "2026-12-22T17:20:39Z",
            "ms": 264000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T17:20:39Z",
            "to": "2026-12-22T17:26:29Z",
            "ms": 350000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T17:37:10Z",
            "to": "2026-12-22T17:41:52Z",
            "ms": 282000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-22T17:41:52Z",
            "to": "2026-12-22T19:15:24Z",
            "ms": 5612000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-22T19:16:57Z",
            "to": "2026-12-22T19:17:14Z",
            "ms": 17000
          },
          {
            "step": "document",
            "label": "Document · visit 3",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-22T19:18:33Z",
            "to": "2026-12-22T19:21:29Z",
            "ms": 176000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-22T19:21:29Z",
            "to": "2026-12-22T19:21:29Z",
            "ms": 0
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-22T19:21:29Z",
            "to": "2026-12-22T19:24:57Z",
            "ms": 208000
          }
        ],
        "activeMs": 121518000,
        "untimed": 1,
        "rows": 13,
        "asBuilt": {
          "amended": 3,
          "as-planned": 9,
          "deviated": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-22T16:55:36Z",
            "findings": {
              "test": 10,
              "code": 4
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-22T17:16:15Z",
            "findings": {
              "test": 13,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-22T17:26:29Z",
            "findings": {
              "test": 9,
              "code": 2
            },
            "route": null
          }
        ],
        "sized": "2026-12-20T23:06:42Z",
        "merged": "2026-12-22T19:20:08Z"
      },
      "group": "1",
      "order": 3
    },
    {
      "issue": 7,
      "title": "The plain HTML preview",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T19:20:10Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/7-js-preview/dashboard.html",
      "folder": "1-contract-and-dashboards-js/7-js-preview/",
      "branch": null,
      "system": "dashboards-js",
      "step": "landed",
      "detail": "Landed in PR #46.",
      "since": "2026-12-25T17:24:50Z",
      "updated": "2026-12-25T17:24:50Z",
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
          "note": "All 520 tests pass. No defect was found in the edge a Group, a Text or a Tag is now given where a line joins it, which is all this review looked at. Changes requested, with three findings, all in the tests and put right on the spot: one test is made stricter, and the browser check gains a few cases. That bars in a Group a line joins are drawn narrower is already stated in the plan's risks.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 46,
        "merge": "796226ece61977ac61f6c3957d8bdf084e619cf6",
        "version": null,
        "date": "2026-12-25"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "dashboards-js",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-24T00:23:11Z",
            "to": "2026-12-24T00:42:31Z",
            "ms": 1160000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-24T01:03:23Z",
            "to": "2026-12-24T01:06:51Z",
            "ms": 208000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-24T01:06:51Z",
            "to": "2026-12-24T01:53:19Z",
            "ms": 2788000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-24T01:53:19Z",
            "to": "2026-12-24T03:19:26Z",
            "ms": 5167000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-24T03:19:26Z",
            "to": "2026-12-24T03:20:45Z",
            "ms": 79000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-24T03:20:45Z",
            "to": "2026-12-24T03:46:03Z",
            "ms": 1518000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T03:46:03Z",
            "to": "2026-12-24T03:56:38Z",
            "ms": 635000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T03:56:38Z",
            "to": "2026-12-24T05:01:58Z",
            "ms": 3920000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T05:01:58Z",
            "to": "2026-12-24T05:15:49Z",
            "ms": 831000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T05:15:49Z",
            "to": "2026-12-24T05:59:53Z",
            "ms": 2644000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T05:59:53Z",
            "to": "2026-12-24T06:15:07Z",
            "ms": 914000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T14:15:00Z",
            "to": "2026-12-24T15:39:36Z",
            "ms": 5076000
          },
          {
            "step": "qa",
            "label": "Quality Review 4",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T15:39:36Z",
            "to": "2026-12-24T16:08:40Z",
            "ms": 1744000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 4",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T16:28:54Z",
            "to": "2026-12-25T02:29:45Z",
            "ms": 36051000
          },
          {
            "step": "qa",
            "label": "Quality Review 5",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T02:29:45Z",
            "to": "2026-12-25T02:45:16Z",
            "ms": 931000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 5 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T02:49:25Z",
            "to": "2026-12-25T03:40:58Z",
            "ms": 3093000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 5 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T08:12:46Z",
            "to": "2026-12-25T08:40:06Z",
            "ms": 1640000
          },
          {
            "step": "qa",
            "label": "Quality Review 6",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T08:40:06Z",
            "to": "2026-12-25T08:52:04Z",
            "ms": 718000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 6",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T08:52:04Z",
            "to": "2026-12-25T09:07:50Z",
            "ms": 946000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-25T09:07:50Z",
            "to": "2026-12-25T09:27:13Z",
            "ms": 1163000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-25T16:40:10Z",
            "to": "2026-12-25T17:18:36Z",
            "ms": 2306000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-25T17:18:36Z",
            "to": "2026-12-25T17:19:20Z",
            "ms": 44000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-25T17:19:20Z",
            "to": "2026-12-25T17:20:32Z",
            "ms": 72000
          }
        ],
        "activeMs": 73648000,
        "untimed": 1,
        "rows": 8,
        "asBuilt": {
          "amended": 5,
          "as-planned": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-24T03:56:38Z",
            "findings": {
              "test": 10,
              "code": 4
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-24T05:15:49Z",
            "findings": {
              "test": 8,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-24T06:15:07Z",
            "findings": {
              "test": 6,
              "code": 3
            },
            "route": "remediation"
          },
          {
            "pass": 4,
            "verdict": "changes-requested",
            "at": "2026-12-24T16:08:40Z",
            "findings": {
              "test": 11,
              "code": 3
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 5,
            "verdict": "changes-requested",
            "at": "2026-12-25T02:45:16Z",
            "findings": {
              "test": 2,
              "code": 1
            },
            "route": "on-the-spot"
          },
          {
            "pass": 6,
            "verdict": "changes-requested",
            "at": "2026-12-25T08:52:04Z",
            "findings": {
              "test": 3,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-24T00:23:11Z",
        "merged": "2026-12-25T17:20:32Z"
      },
      "group": "1",
      "order": 4
    },
    {
      "issue": 8,
      "title": "The repository work board's JavaScript definition",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T19:20:10Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 18,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 12,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T08:52:31Z",
          "hold": "enables"
        },
        {
          "issue": 10,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-27T17:43:55Z",
          "hold": "enables"
        },
        {
          "issue": 9,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T06:59:25Z",
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/8-js-work-board/dashboard.html",
      "folder": "1-contract-and-dashboards-js/8-js-work-board/",
      "branch": null,
      "system": "dashboards-js",
      "step": "landed",
      "detail": "Landed in PR #48.",
      "since": "2026-12-26T00:59:54Z",
      "updated": "2026-12-26T00:59:54Z",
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
          "note": "Changes requested, with five findings in the tests and two in the code, small faults in the text of a title. All seven were fixed, with one more gap of the same kind, and each fix in the code had a test seen failing before it. The package then had 745 tests, and every one passed. No review has read the build since these fixes.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 48,
        "merge": "093237188bb73cf4c6864a5298682afb150df94f",
        "version": null,
        "date": "2026-12-26"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "dashboards-js",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-25T18:49:35Z",
            "to": "2026-12-25T19:05:49Z",
            "ms": 974000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-25T19:08:08Z",
            "to": "2026-12-25T19:08:45Z",
            "ms": 37000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-25T19:08:45Z",
            "to": "2026-12-25T19:08:45Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-25T19:08:45Z",
            "to": "2026-12-25T21:26:58Z",
            "ms": 8293000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-25T21:26:58Z",
            "to": "2026-12-25T21:29:04Z",
            "ms": 126000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-25T21:29:04Z",
            "to": "2026-12-25T22:12:00Z",
            "ms": 2576000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T22:12:00Z",
            "to": "2026-12-25T22:27:09Z",
            "ms": 909000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T22:27:09Z",
            "to": "2026-12-25T22:38:10Z",
            "ms": 661000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T22:38:10Z",
            "to": "2026-12-25T22:50:40Z",
            "ms": 750000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T22:50:40Z",
            "to": "2026-12-25T22:57:46Z",
            "ms": 426000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T22:57:46Z",
            "to": "2026-12-25T23:29:25Z",
            "ms": 1899000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T23:29:25Z",
            "to": "2026-12-25T23:29:56Z",
            "ms": 31000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T23:32:10Z",
            "to": "2026-12-25T23:38:07Z",
            "ms": 357000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-25T23:38:07Z",
            "to": "2026-12-26T00:56:47Z",
            "ms": 4720000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-26T00:56:47Z",
            "to": "2026-12-26T00:59:53Z",
            "ms": 186000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-26T00:59:53Z",
            "to": "2026-12-26T00:59:53Z",
            "ms": 0
          }
        ],
        "activeMs": 21945000,
        "untimed": 1,
        "rows": 10,
        "asBuilt": {
          "as-planned": 8,
          "amended": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-25T22:27:09Z",
            "findings": {
              "test": 12,
              "code": 3
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-25T22:50:40Z",
            "findings": {
              "test": 4,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-25T23:29:25Z",
            "findings": {
              "test": 5,
              "code": 2
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-25T18:49:35Z",
        "merged": "2026-12-26T00:59:53Z"
      },
      "group": "1",
      "order": 5
    },
    {
      "issue": 9,
      "title": "The org work board's JavaScript definition",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 8,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T00:59:54Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 19,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/9-js-org-work-board/dashboard.html",
      "folder": "1-contract-and-dashboards-js/9-js-org-work-board/",
      "branch": null,
      "system": "dashboards-js-board-definitions",
      "step": "landed",
      "detail": "Landed in PR #51.",
      "since": "2026-12-26T07:03:35Z",
      "updated": "2026-12-26T07:03:35Z",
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
          "note": "Of 893 tests 892 pass, and one is skipped, which only Windows runs. Changes requested, with eight minor findings, all in the tests and none in the code: six fallbacks are reached by no component case, one of them covered before the shared parts moved, and two cases stand at the path of a module they no longer test. They are put right on the spot, with no further review.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 51,
        "merge": "2447ddaefd56549340c98c48c64e24af2b192956",
        "version": null,
        "date": "2026-12-26"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Board definitions",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-26T01:24:52Z",
            "to": "2026-12-26T02:00:41Z",
            "ms": 2149000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-26T02:02:54Z",
            "to": "2026-12-26T02:06:33Z",
            "ms": 219000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-26T02:06:33Z",
            "to": "2026-12-26T02:06:33Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-26T02:06:33Z",
            "to": "2026-12-26T04:19:47Z",
            "ms": 7994000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-26T04:19:47Z",
            "to": "2026-12-26T04:21:15Z",
            "ms": 88000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-26T04:21:15Z",
            "to": "2026-12-26T05:12:11Z",
            "ms": 3056000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T05:12:11Z",
            "to": "2026-12-26T05:24:59Z",
            "ms": 768000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T05:24:59Z",
            "to": "2026-12-26T05:31:01Z",
            "ms": 362000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-26T05:31:01Z",
            "to": "2026-12-26T06:56:31Z",
            "ms": 5130000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-26T06:56:31Z",
            "to": "2026-12-26T06:57:18Z",
            "ms": 47000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-26T06:57:18Z",
            "to": "2026-12-26T06:59:24Z",
            "ms": 126000
          }
        ],
        "activeMs": 19939000,
        "untimed": 1,
        "rows": 9,
        "asBuilt": {
          "as-planned": 8,
          "amended": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-26T05:24:59Z",
            "findings": {
              "test": 8,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-26T01:24:52Z",
        "merged": "2026-12-26T06:59:24Z"
      },
      "group": "1",
      "order": 6
    },
    {
      "issue": 10,
      "title": "The issue and tracking boards in JavaScript: the board itself",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 8,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T00:59:54Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 20,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 11,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T02:45:29Z",
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/10-js-plan-board-core/dashboard.html",
      "folder": "1-contract-and-dashboards-js/10-js-plan-board-core/",
      "branch": null,
      "system": "dashboards-js-board-definitions",
      "step": "landed",
      "detail": "Landed in PR #56.",
      "since": "2026-12-27T17:49:28Z",
      "updated": "2026-12-27T17:49:28Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 56,
        "merge": "2b0dec33d85f1859795f2a7d4bb26f95376d1a84",
        "version": null,
        "date": "2026-12-27"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Board definitions",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-26T07:11:02Z",
            "to": "2026-12-26T07:50:16Z",
            "ms": 2354000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-26T18:57:09Z",
            "to": "2026-12-26T18:57:33Z",
            "ms": 24000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-26T18:57:33Z",
            "to": "2026-12-26T18:57:33Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-26T18:57:33Z",
            "to": "2026-12-27T05:24:14Z",
            "ms": 37601000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-27T05:24:14Z",
            "to": "2026-12-27T05:26:06Z",
            "ms": 112000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-27T05:26:06Z",
            "to": "2026-12-27T07:07:11Z",
            "ms": 6065000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T07:07:11Z",
            "to": "2026-12-27T07:27:43Z",
            "ms": 1232000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T07:27:43Z",
            "to": "2026-12-27T07:36:20Z",
            "ms": 517000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T07:36:20Z",
            "to": "2026-12-27T08:02:46Z",
            "ms": 1586000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T08:02:46Z",
            "to": "2026-12-27T08:48:00Z",
            "ms": 2714000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T08:48:00Z",
            "to": "2026-12-27T09:06:14Z",
            "ms": 1094000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T09:06:14Z",
            "to": "2026-12-27T09:06:50Z",
            "ms": 36000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-27T14:39:33Z",
            "to": "2026-12-27T14:43:30Z",
            "ms": 237000
          },
          {
            "step": "qa",
            "label": "Quality Review 4",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-27T14:43:30Z",
            "to": "2026-12-27T14:46:28Z",
            "ms": 178000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-27T14:46:28Z",
            "to": "2026-12-27T17:40:15Z",
            "ms": 10427000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-27T17:40:15Z",
            "to": "2026-12-27T17:41:01Z",
            "ms": 46000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-27T17:41:01Z",
            "to": "2026-12-27T17:43:54Z",
            "ms": 173000
          }
        ],
        "activeMs": 64396000,
        "untimed": 1,
        "rows": 13,
        "asBuilt": {
          "amended": 8,
          "as-planned": 5
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-27T07:27:43Z",
            "findings": {
              "test": 12,
              "code": 5
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-27T08:02:46Z",
            "findings": {
              "test": 14,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-27T09:06:14Z",
            "findings": {
              "test": 8,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 4,
            "verdict": "approved",
            "at": "2026-12-27T14:46:28Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-26T07:11:02Z",
        "merged": "2026-12-27T17:43:54Z"
      },
      "group": "1",
      "order": 7
    },
    {
      "issue": 11,
      "title": "The issue and tracking boards in JavaScript: the remaining Tabs",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 10,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-27T17:43:55Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 21,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/11-js-plan-board-tabs/dashboard.html",
      "folder": "1-contract-and-dashboards-js/11-js-plan-board-tabs/",
      "branch": null,
      "system": "dashboards-js-board-definitions",
      "step": "landed",
      "detail": "Landed in PR #58.",
      "since": "2026-12-29T03:42:56Z",
      "updated": "2026-12-29T03:42:56Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-28",
          "at": "2026-12-28T20:09:47Z",
          "findings": {
            "documentation": 0,
            "test": 6,
            "code": 5
          },
          "severity": {
            "minor": 5,
            "other": 6
          },
          "route": "re-plan-then-remediation",
          "note": "Of 1,436 tests 1,434 pass, and two are skipped by design. Changes requested, with five findings in the code and six in the tests. In the code: a phase of the trail called by a name that every object answers to, such as `constructor`, makes the kind throw; two new classes of one name in an ABI dump, and one folder at two places of the record, each give a document that breaks the rule on keys; a kind of file by such a name is worded as a function; and a dump with no path can share its keys with another. In the tests: the folders' case misses four ways to break its rules; a system with no name, the words of the readers' problems and eight smaller rules are held by no value written by hand; two fields of a unit's review are missing from the damaged data; and no expected document was read in a browser, as the guide for contributors asks before the commit. The plan was revised and ten of the eleven were fixed. The reading in a browser waits until before the first release, and the guide says so now."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-29",
          "at": "2026-12-29T00:23:48Z",
          "findings": {
            "documentation": 0,
            "test": 3,
            "code": 0
          },
          "severity": {
            "minor": 3,
            "other": 0
          },
          "route": "on-the-spot",
          "note": "All eleven findings of Quality Review 1 are closed, and the code has none left. Changes requested, with three minor findings in the tests. The line on a dump's new classes is held for two of its six kinds; the gating case on Legends leaves the Timeline Tab out, and neither the plan nor the record said so; and the folders' case passes three forms of a name given on. The first and the third were closed on the spot by data, words and a pattern of the tests. The second is recorded as a deviation and a known gap, with the component cases that hold that Tab's Legends. No line of code and no expected document changed.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 58,
        "merge": "b65e83a3050db62e4a8888bd3b4b689331ee3958",
        "version": null,
        "date": "2026-12-29"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Board definitions",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-27T22:24:17Z",
            "to": "2026-12-27T23:13:14Z",
            "ms": 2937000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-27T23:27:50Z",
            "to": "2026-12-27T23:53:25Z",
            "ms": 1535000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-27T23:53:25Z",
            "to": "2026-12-28T02:12:01Z",
            "ms": 8316000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-28T02:12:01Z",
            "to": "2026-12-28T02:12:14Z",
            "ms": 13000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 1",
            "family": "build",
            "shade": 100,
            "from": "2026-12-28T02:12:14Z",
            "to": "2026-12-28T08:46:40Z",
            "ms": 23666000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 2",
            "family": "build",
            "shade": 100,
            "from": "2026-12-28T16:59:39Z",
            "to": "2026-12-28T19:20:28Z",
            "ms": 8449000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-28T19:20:28Z",
            "to": "2026-12-28T20:09:47Z",
            "ms": 2959000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-28T20:09:47Z",
            "to": "2026-12-28T23:38:46Z",
            "ms": 12539000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-28T23:38:46Z",
            "to": "2026-12-29T00:23:48Z",
            "ms": 2702000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T00:23:48Z",
            "to": "2026-12-29T00:42:02Z",
            "ms": 1094000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-29T00:42:02Z",
            "to": "2026-12-29T02:41:08Z",
            "ms": 7146000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-29T02:41:08Z",
            "to": "2026-12-29T02:41:08Z",
            "ms": 0
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-29T02:41:08Z",
            "to": "2026-12-29T02:45:28Z",
            "ms": 260000
          }
        ],
        "activeMs": 71616000,
        "untimed": 1,
        "rows": 14,
        "asBuilt": {
          "amended": 7,
          "as-planned": 6,
          "deviated": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-28T20:09:47Z",
            "findings": {
              "documentation": 0,
              "test": 6,
              "code": 5
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-29T00:23:48Z",
            "findings": {
              "documentation": 0,
              "test": 3,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-27T22:24:17Z",
        "merged": "2026-12-29T02:45:28Z"
      },
      "group": "1",
      "order": 8
    },
    {
      "issue": 12,
      "title": "The tooling and the built file",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 8,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T00:59:54Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/12-js-tooling/dashboard.html",
      "folder": "1-contract-and-dashboards-js/12-js-tooling/",
      "branch": null,
      "system": "dashboards-js-tooling",
      "step": "landed",
      "detail": "Landed in PR #60.",
      "since": "2026-12-29T08:59:37Z",
      "updated": "2026-12-29T08:59:37Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 60,
        "merge": "1e91d67a1d01e0b56abce23344921b6120c3c7b8",
        "version": null,
        "date": "2026-12-29"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Tooling",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-29T03:28:03Z",
            "to": "2026-12-29T03:55:28Z",
            "ms": 1645000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-29T03:59:58Z",
            "to": "2026-12-29T04:00:36Z",
            "ms": 38000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-29T04:00:36Z",
            "to": "2026-12-29T04:00:36Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-29T04:00:36Z",
            "to": "2026-12-29T05:03:01Z",
            "ms": 3745000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-29T05:03:01Z",
            "to": "2026-12-29T05:04:47Z",
            "ms": 106000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-29T05:04:47Z",
            "to": "2026-12-29T05:15:44Z",
            "ms": 657000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T05:15:44Z",
            "to": "2026-12-29T05:28:20Z",
            "ms": 756000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T05:28:20Z",
            "to": "2026-12-29T06:29:16Z",
            "ms": 3656000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T06:29:16Z",
            "to": "2026-12-29T06:40:11Z",
            "ms": 655000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T06:40:11Z",
            "to": "2026-12-29T07:09:10Z",
            "ms": 1739000
          },
          {
            "step": "qa",
            "label": "Quality Review 3 · visit 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T07:09:10Z",
            "to": "2026-12-29T07:21:07Z",
            "ms": 717000
          },
          {
            "step": "qa",
            "label": "Quality Review 3 · visit 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T07:21:07Z",
            "to": "2026-12-29T07:21:07Z",
            "ms": 0
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-29T07:21:07Z",
            "to": "2026-12-29T08:47:58Z",
            "ms": 5211000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-29T08:47:58Z",
            "to": "2026-12-29T08:48:42Z",
            "ms": 44000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-29T08:48:42Z",
            "to": "2026-12-29T08:52:30Z",
            "ms": 228000
          }
        ],
        "activeMs": 19197000,
        "untimed": 1,
        "rows": 11,
        "asBuilt": {
          "amended": 4,
          "as-planned": 7
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-29T05:28:20Z",
            "findings": {
              "test": 4,
              "code": 5
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-29T06:40:11Z",
            "findings": {
              "test": 0,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "approved",
            "at": "2026-12-29T07:21:07Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-29T03:28:03Z",
        "merged": "2026-12-29T08:52:30Z"
      },
      "group": "1",
      "order": 9
    },
    {
      "issue": 13,
      "title": "Module 1's first release",
      "state": "OPEN",
      "created": "2026-12-20",
      "parent": 1,
      "waitsOn": [
        {
          "issue": 88,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 85,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 12,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T08:52:31Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 11,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T02:45:29Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 10,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-27T17:43:55Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T06:59:25Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T00:59:54Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-25T17:20:33Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 6,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-22T19:20:10Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 91,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "1-contract-and-dashboards-js/13-js-first-release/dashboard.html",
      "folder": "1-contract-and-dashboards-js/13-js-first-release/",
      "branch": "feat/issue-13-js-first-release",
      "system": "dashboards-js-tooling",
      "step": "document",
      "detail": "Document: 6 of 6 stages done; every stage done.",
      "since": "2026-12-29T20:35:21Z",
      "updated": "2026-12-29T21:33:21Z",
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
      "status": "complete",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": null,
        "total": null
      },
      "active": true,
      "systemName": "Tooling",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-29T16:02:25Z",
            "to": "2026-12-29T17:07:04Z",
            "ms": 3879000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-29T17:07:04Z",
            "to": "2026-12-29T17:07:04Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-29T17:07:04Z",
            "to": "2026-12-29T17:45:13Z",
            "ms": 2289000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-29T17:45:13Z",
            "to": "2026-12-29T19:24:50Z",
            "ms": 5977000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-29T19:24:50Z",
            "to": "2026-12-29T20:06:14Z",
            "ms": 2484000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T20:06:14Z",
            "to": "2026-12-29T20:14:04Z",
            "ms": 470000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T20:14:04Z",
            "to": "2026-12-29T20:31:03Z",
            "ms": 1019000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T20:31:03Z",
            "to": "2026-12-29T20:34:19Z",
            "ms": 196000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T20:34:19Z",
            "to": "2026-12-29T20:34:27Z",
            "ms": 8000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T20:34:27Z",
            "to": "2026-12-29T20:35:21Z",
            "ms": 54000
          }
        ],
        "activeMs": 16376000,
        "untimed": 1,
        "rows": 9,
        "asBuilt": {
          "as-planned": 3,
          "amended": 3,
          "partially-built": 1,
          "pending": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-29T20:14:04Z",
            "findings": {},
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-29T20:34:19Z",
            "findings": {
              "code": 7
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "approved",
            "at": "2026-12-29T20:35:21Z",
            "findings": {},
            "route": null
          }
        ],
        "sized": "2026-12-29T16:02:25Z",
        "merged": null
      },
      "group": "1",
      "order": 10
    },
    {
      "issue": 43,
      "title": "Add to the design: repositories keep their boards' data, not the drawn boards",
      "state": "OPEN",
      "created": "2026-12-23",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 14,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": ".dashboards",
      "run": null,
      "group": "other",
      "order": 0
    },
    {
      "issue": 69,
      "title": "Some words of the issue boards' kind say what the data does not",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "69-board-words/dashboard.html",
      "folder": "69-board-words/",
      "branch": null,
      "system": "dashboards-js-board-definitions",
      "step": "landed",
      "detail": "Landed in PR #75.",
      "since": "2026-12-29T19:15:41Z",
      "updated": "2026-12-29T19:15:41Z",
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
          "note": "Nothing is wrong on any example board. Of 1,488 tests 1,487 pass, and one is skipped: the case of a path in Windows' long form. Changes requested, with four minor findings, all answered on the spot: one in the tests and three counted as code. In the tests: no case held three details of the rule on `not yet`, and three assertions hold them now. Counted as code: a tracking board whose data names no steps can say `not recorded` of a later step at its landing, which is kept and named in the plan as a risk; the CHANGELOG and the note in the plan of #11 said too much of a dropped unit, and now say that the Landing Order still draws what depends on it; and the plan named the wrong test as the one skipped.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 75,
        "merge": "9ada63b361331e73b5d8c55160a49ee975e09c14",
        "version": null,
        "date": "2026-12-29"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "Board definitions",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-29T17:30:28Z",
            "to": "2026-12-29T18:07:20Z",
            "ms": 2212000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-29T18:07:20Z",
            "to": "2026-12-29T18:07:52Z",
            "ms": 32000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-29T18:07:52Z",
            "to": "2026-12-29T18:17:30Z",
            "ms": 578000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T18:17:30Z",
            "to": "2026-12-29T18:25:15Z",
            "ms": 465000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T18:25:15Z",
            "to": "2026-12-29T18:28:30Z",
            "ms": 195000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-29T18:28:30Z",
            "to": "2026-12-29T19:06:21Z",
            "ms": 2271000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-29T19:06:21Z",
            "to": "2026-12-29T19:06:54Z",
            "ms": 33000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-29T19:06:54Z",
            "to": "2026-12-29T19:11:47Z",
            "ms": 293000
          }
        ],
        "activeMs": 6079000,
        "untimed": 1,
        "rows": 8,
        "asBuilt": {
          "as-planned": 6,
          "amended": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-29T18:25:15Z",
            "findings": {
              "test": 1,
              "code": 3
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-29T17:30:28Z",
        "merged": "2026-12-29T19:11:47Z"
      },
      "group": "other",
      "order": 1
    },
    {
      "issue": 90,
      "title": "The contract for a store at a web address: the index, the public forms of a board, and the form of a link",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 17,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 100,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 95,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 147,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "contract",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "the contract",
      "run": null,
      "group": "other",
      "order": 2
    },
    {
      "issue": 91,
      "title": "The library in a browser: one file, the plain drawing, and a drawn board changed in place",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 13,
          "state": "OPEN",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 149,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "dashboards-js",
      "run": null,
      "group": "other",
      "order": 3
    },
    {
      "issue": 93,
      "title": "The contract of a drawing, and a harness page that tries one",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 24,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "contract",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "the contract",
      "run": null,
      "group": "other",
      "order": 4
    },
    {
      "issue": 94,
      "title": "The boards' look: the upper part of a board",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "dashboards-js",
      "run": null,
      "group": "other",
      "order": 5
    },
    {
      "issue": 95,
      "title": "The board definitions read what is held back, and the number of open questions",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 90,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 96,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js-board-definitions",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Board definitions",
      "run": null,
      "group": "other",
      "order": 6
    },
    {
      "issue": 96,
      "title": "The look as a drawing behind the seam, and its first release",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 95,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 94,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 93,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 91,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 99,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 150,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "dashboards-js",
      "run": null,
      "group": "other",
      "order": 7
    },
    {
      "issue": 97,
      "title": "The boards' look: whole boards",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 96,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 101,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 151,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "dashboards-js",
      "run": null,
      "group": "other",
      "order": 8
    },
    {
      "issue": 98,
      "title": "The kind `state-board`: the contract's additions and its JavaScript definition",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 99,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js-board-definitions",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "Board definitions",
      "run": null,
      "group": "other",
      "order": 9
    },
    {
      "issue": 99,
      "title": "The boards' look: state boards",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 98,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 96,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 102,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 152,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "dashboards-js",
      "run": null,
      "group": "other",
      "order": 10
    },
    {
      "issue": 100,
      "title": "The boards' data rules, writers and public-form builder in `dashboards-js`",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 90,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 103,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "dashboards-js",
      "run": null,
      "group": "other",
      "order": 11
    },
    {
      "issue": 101,
      "title": "The web pages in Kotlin: a module that draws the look's markup, and its shell",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 21,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 19,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 16,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 107,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 97,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 102,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 153,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": ".dashboards",
      "run": null,
      "group": "other",
      "order": 12
    },
    {
      "issue": 102,
      "title": "The state boards' Kotlin definition, and their drawing in the web pages in Kotlin",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 101,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 99,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": ".dashboards",
      "run": null,
      "group": "other",
      "order": 13
    },
    {
      "issue": 103,
      "title": "The boards' data rules and writers in Kotlin",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 21,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 100,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "repo": "SpartanLaboratories/OrganizationPage",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": ".dashboards",
      "run": null,
      "group": "other",
      "order": 14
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
    {
      "issue": 2,
      "title": "The Kotlin library and the Compose applications: modules 2 and 3 up to their first releases",
      "state": "OPEN",
      "board": null,
      "items": [
        {
          "issue": 14,
          "title": "The Gradle build",
          "state": "OPEN"
        },
        {
          "issue": 15,
          "title": "The Kotlin element model and palette",
          "state": "OPEN"
        },
        {
          "issue": 16,
          "title": "View state and browsing",
          "state": "OPEN"
        },
        {
          "issue": 17,
          "title": "Board kinds, the board source and the workspace source",
          "state": "OPEN"
        },
        {
          "issue": 18,
          "title": "The repository work board's Kotlin definition",
          "state": "OPEN"
        },
        {
          "issue": 19,
          "title": "The org work board's Kotlin definition",
          "state": "OPEN"
        },
        {
          "issue": 20,
          "title": "The issue and tracking boards in Kotlin: the board itself",
          "state": "OPEN"
        },
        {
          "issue": 21,
          "title": "The issue and tracking boards in Kotlin: the remaining Tabs",
          "state": "OPEN"
        },
        {
          "issue": 22,
          "title": "The desktop's boards",
          "state": "OPEN"
        },
        {
          "issue": 23,
          "title": "The project site",
          "state": "OPEN"
        },
        {
          "issue": 24,
          "title": "The Compose modules and the Theme",
          "state": "OPEN"
        },
        {
          "issue": 25,
          "title": "The Board renderer: containers, labels and controls",
          "state": "OPEN"
        },
        {
          "issue": 26,
          "title": "The Board renderer: bars and marks",
          "state": "OPEN"
        },
        {
          "issue": 27,
          "title": "The Workspace view",
          "state": "OPEN"
        },
        {
          "issue": 28,
          "title": "The Compose desktop application",
          "state": "OPEN"
        },
        {
          "issue": 29,
          "title": "The Compose web application",
          "state": "OPEN"
        },
        {
          "issue": 30,
          "title": "The local server",
          "state": "OPEN"
        },
        {
          "issue": 31,
          "title": "Module 2's first release",
          "state": "OPEN"
        },
        {
          "issue": 32,
          "title": "Module 3's first release",
          "state": "OPEN"
        }
      ]
    },
    {
      "issue": 3,
      "title": "The SpartanUI application: module 4 up to its first release",
      "state": "OPEN",
      "board": null,
      "items": [
        {
          "issue": 33,
          "title": "The SpartanUI application: Layout",
          "state": "OPEN"
        },
        {
          "issue": 34,
          "title": "The SpartanUI application: the window",
          "state": "OPEN"
        },
        {
          "issue": 35,
          "title": "Module 4's first release",
          "state": "OPEN"
        }
      ]
    }
  ],
  "unscheduled": [
    {
      "issue": 104,
      "title": "The work boards in JavaScript name a state board that is not there, and count runs as a repository's open issues",
      "labels": [
        "bug"
      ],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 103,
      "title": "The boards' data rules and writers in Kotlin",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards"
    },
    {
      "issue": 102,
      "title": "The state boards' Kotlin definition, and their drawing in the web pages in Kotlin",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards"
    },
    {
      "issue": 101,
      "title": "The web pages in Kotlin: a module that draws the look's markup, and its shell",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards"
    },
    {
      "issue": 100,
      "title": "The boards' data rules, writers and public-form builder in `dashboards-js`",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js"
    },
    {
      "issue": 99,
      "title": "The boards' look: state boards",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js"
    },
    {
      "issue": 98,
      "title": "The kind `state-board`: the contract's additions and its JavaScript definition",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 97,
      "title": "The boards' look: whole boards",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js"
    },
    {
      "issue": 96,
      "title": "The look as a drawing behind the seam, and its first release",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js"
    },
    {
      "issue": 95,
      "title": "The board definitions read what is held back, and the number of open questions",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 94,
      "title": "The boards' look: the upper part of a board",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js"
    },
    {
      "issue": 93,
      "title": "The contract of a drawing, and a harness page that tries one",
      "labels": [],
      "created": "2026-12-29",
      "system": "contract"
    },
    {
      "issue": 91,
      "title": "The library in a browser: one file, the plain drawing, and a drawn board changed in place",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js"
    },
    {
      "issue": 90,
      "title": "The contract for a store at a web address: the index, the public forms of a board, and the form of a link",
      "labels": [],
      "created": "2026-12-29",
      "system": "contract"
    },
    {
      "issue": 89,
      "title": "In the preview an Orbit's numbers stand off their circle where an item has a line of its choice below it",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 88,
      "title": "Four real boards have paths longer than the contract's 160 characters of a document key",
      "labels": [],
      "created": "2026-12-29",
      "system": "contract"
    },
    {
      "issue": 87,
      "title": "Words of the boards that read false or unclear on real boards' data",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 86,
      "title": "The issue boards' kind shows backticks, links and bold of the data's Markdown as characters",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 85,
      "title": "A Row's evidence written as code with a line number keeps a lone backtick and is placed in the wrong folder",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 83,
      "title": "A Row's evidence written as a short path is said to stand under the plan's own folder",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 82,
      "title": "Small things the issue boards' documents leave out or say loosely, against their HTML boards",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 81,
      "title": "The Timeline's Legend leaves out the kinds of work whose steps have no time, though their tones are drawn",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 80,
      "title": "A bar's part cannot say that it is planned, so what is still to come is drawn as solid as what is done",
      "labels": [],
      "created": "2026-12-29",
      "system": "contract"
    },
    {
      "issue": 79,
      "title": "The preview shows raw keys as words, cuts a step's first letter and leaves holes after a Chip",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 78,
      "title": "One wide drawing makes the whole preview page wider than the window",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 77,
      "title": "The preview's Arrow between two neighbours runs across the words of the one it points at",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 74,
      "title": "Words of a finished issue board still say \"yet\" of what will not come",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 73,
      "title": "A unit read as landed from its own repository is still listed as a blocker",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 71,
      "title": "The org work board links a repository's name to GitHub, not to its work board",
      "labels": [
        "bug"
      ],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 68,
      "title": "The preview writes a bar's values twice, and the run clock's durations as bare seconds",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 67,
      "title": "The preview draws bars of one scale at different widths, so a tracking board's units cannot be compared",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 66,
      "title": "The preview writes the texts of Tracers over one another on the Timeline Tab",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 65,
      "title": "The preview squeezes a list beside a wide drawing until it cannot be read",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 63,
      "title": "The preview's figure of issues filed and landed is covered by the words of its points",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-preview"
    },
    {
      "issue": 62,
      "title": "The issue board's kind refuses a unit's need of a unit that is not filed yet",
      "labels": [],
      "created": "2026-12-29",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 55,
      "title": "The issue boards' kind does not read the work outside a tracking board that a unit waits for",
      "labels": [],
      "created": "2026-12-27",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 54,
      "title": "The work boards miscount a review with no verdict and take the last review by data order",
      "labels": [],
      "created": "2026-12-27",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 53,
      "title": "A Row of a live work board opens no board when that board is read from the default branch",
      "labels": [],
      "created": "2026-12-27",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 52,
      "title": "The work boards do not say which issues landed together",
      "labels": [],
      "created": "2026-12-27",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 50,
      "title": "The figure of issues filed and landed can give a later day as the board's date",
      "labels": [],
      "created": "2026-12-26",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 49,
      "title": "A repository named in another letter case counts as another repository on a work board",
      "labels": [],
      "created": "2026-12-26",
      "system": "dashboards-js-board-definitions"
    },
    {
      "issue": 43,
      "title": "Add to the design: repositories keep their boards' data, not the drawn boards",
      "labels": [],
      "created": "2026-12-23",
      "system": "dashboards"
    },
    {
      "issue": 42,
      "title": "Validating deeply nested elements that share a key costs time and memory with the square of the depth",
      "labels": [],
      "created": "2026-12-22",
      "system": "dashboards-js-elements"
    },
    {
      "issue": 41,
      "title": "The JavaScript validation reads inherited properties in its one-element rules",
      "labels": [],
      "created": "2026-12-22",
      "system": "dashboards-js-elements"
    },
    {
      "issue": 40,
      "title": "An openFile path can name a Windows drive",
      "labels": [],
      "created": "2026-12-22",
      "system": "contract"
    }
  ],
  "issues": [
    {
      "issue": 1,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 2,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 3,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 4,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-20"
    },
    {
      "issue": 5,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-20"
    },
    {
      "issue": 6,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-22"
    },
    {
      "issue": 7,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-25"
    },
    {
      "issue": 8,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-26"
    },
    {
      "issue": 9,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-26"
    },
    {
      "issue": 10,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-27"
    },
    {
      "issue": 11,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-29"
    },
    {
      "issue": 12,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-20",
      "closedAt": "2026-12-29"
    },
    {
      "issue": 13,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 14,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 15,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 16,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 17,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 18,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 19,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 20,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 21,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 22,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 23,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 24,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 25,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 26,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 27,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 28,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 29,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 30,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 31,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 32,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 33,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 34,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 35,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 40,
      "state": "OPEN",
      "created": "2026-12-22"
    },
    {
      "issue": 41,
      "state": "OPEN",
      "created": "2026-12-22"
    },
    {
      "issue": 42,
      "state": "OPEN",
      "created": "2026-12-22"
    },
    {
      "issue": 43,
      "state": "OPEN",
      "created": "2026-12-23"
    },
    {
      "issue": 49,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 50,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 52,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 53,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 54,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 55,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 62,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 63,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 65,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 66,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 67,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 68,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 69,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-29",
      "closedAt": "2026-12-29"
    },
    {
      "issue": 71,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 73,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 74,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 77,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 78,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 79,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 80,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 81,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 82,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 83,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 85,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 86,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 87,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 88,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 89,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 90,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 91,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 93,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 94,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 95,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 96,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 97,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 98,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 99,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 100,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 101,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 102,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 103,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 104,
      "state": "OPEN",
      "created": "2026-12-29"
    }
  ]
}
);
