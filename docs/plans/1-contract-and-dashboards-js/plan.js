/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 1,
  "slug": "1-contract-and-dashboards-js",
  "folder": "docs/plans/1-contract-and-dashboards-js",
  "kind": "tracking",
  "title": "The contract and dashboards-js",
  "issueTitle": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
  "function": "The repository holds only its licence and a one-line README. This tracking issue builds the first ten units of its systems design: the root files and an empty JavaScript package, the contract the four modules share, module 1 (`dashboards-js`) with the JavaScript definitions of the repository work board, the org work board and the issue and tracking boards, the plain HTML preview and the tooling, and module 1's first release at `0.1.0`. None of these units waits for anything outside this repository, so all ten can land while the organization's build framework is still unreleased.",
  "status": "building",
  "sized": null,
  "parent": null,
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "e29c155",
    "date": "2026-12-19"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "contract",
      "name": "the contract",
      "slot": 2,
      "top": "contract",
      "status": "planned",
      "page": null,
      "board": null
    },
    {
      "slug": "dashboards-js",
      "name": "dashboards-js",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "page": null,
      "board": null
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-20T01:34:57Z",
    "updated": "2026-12-20T01:34:57Z",
    "detail": "0 of 10 units landed; #4 in progress; #5 up next.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
      "document",
      "landing",
      "merge",
      "sub-issues",
      "implementation",
      "landed"
    ],
    "current": [
      "repository-foundation.built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": null,
    "history": {},
    "next": "contract",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Current state",
      "date": "2026-12-20",
      "ref": "architecture.md#2-current-state",
      "note": "the repository and the dashboards as the design read them on 2026-12-19"
    },
    {
      "column": "considered",
      "label": "Systems design",
      "date": "2026-12-20",
      "ref": "architecture.md",
      "note": "§10 alternatives, §11 decomposition into 32 units; units 1 to 10 are this issue's"
    },
    {
      "column": "verdict",
      "label": "Design merged, sub-issues filed",
      "date": "2026-12-20",
      "ref": "PR #36",
      "note": "the design merged as 3be708d; #4 to #13 filed as sub-issues, with blocked-by links in landing order"
    }
  ],
  "trail": [
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Issue #1 opened",
      "ref": "#1"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Sub-issues filed: #4 to #13, with blocked-by links"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "PR #36 merged: the systems design of the repository",
      "ref": "3be708d"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "#4 started"
    }
  ],
  "rows": [
    {
      "id": "repository-foundation",
      "group": "Repository",
      "name": "The repository and the JavaScript package",
      "system": "dashboards-js",
      "where": "root files · `dashboards-js/` · `contract/`, `docs/`",
      "unit": {
        "n": 1,
        "slug": "repository-foundation",
        "issue": 4,
        "blockedBy": [],
        "branch": null,
        "folder": "4-repository-foundation/",
        "board": "4-repository-foundation/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": null
        },
        "versions": "dashboards-js 0.1.0-SNAPSHOT (new, unreleased)",
        "live": {
          "step": "document",
          "since": "2026-12-20T13:02:44Z",
          "updated": "2026-12-20T14:04:46Z",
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
          "waitingOn": null,
          "resume": null,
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
          "status": "building",
          "branch": "feat/issue-4-repository-foundation",
          "event": {
            "name": "document",
            "at": "2026-12-20T14:04:46Z",
            "note": "6 of 6 stages done"
          },
          "asked": [
            {
              "step": "remediation",
              "text": "How should the last test finding be cleared: a settings file that names its options block twice passes the test of the type check settings?",
              "options": [
                "Hold it in the test: the settings file names its options block once",
                "Record it as a known gap in the documents",
                "Leave the change as it stands"
              ],
              "answer": null,
              "asked": "2026-12-20T05:00:36Z",
              "answered": "2026-12-20T12:37:44Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 2,
            "since": "2026-12-20T04:11:08Z"
          },
          "stages": [
            {
              "id": "S1",
              "name": "The root files",
              "state": "done",
              "rows": [
                "root-files"
              ],
              "brief": "Line endings, ignored files and editor settings that every later file follows",
              "kind": "work",
              "steps": [
                {
                  "id": "gitattributes",
                  "name": ".gitattributes",
                  "state": "done",
                  "finished": "2026-12-20T03:16:36Z"
                },
                {
                  "id": "gitignore",
                  "name": ".gitignore",
                  "state": "done",
                  "finished": "2026-12-20T03:16:36Z"
                },
                {
                  "id": "editorconfig",
                  "name": ".editorconfig",
                  "state": "done",
                  "finished": "2026-12-20T03:16:36Z"
                }
              ],
              "ref": "plan.md#s1--the-root-files",
              "started": "2026-12-20T03:15:00Z",
              "finished": "2026-12-20T03:16:36Z",
              "report": "The three root files are in place: .gitattributes gives every text file LF endings on every system, .gitignore keeps node_modules and editor files out and leaves bin/ as source, and .editorconfig sets two spaces, four for Kotlin, and 120 columns."
            },
            {
              "id": "S2",
              "name": "The package and its test sets",
              "state": "done",
              "rows": [
                "js-package",
                "test-sets"
              ],
              "brief": "An empty, private package whose six test sets run with Node alone, its manifest held to module 1's design",
              "kind": "work",
              "steps": [
                {
                  "id": "manifest",
                  "name": "the package's manifest",
                  "state": "done",
                  "finished": "2026-12-20T03:17:00Z"
                },
                {
                  "id": "sets",
                  "name": "the six set folders",
                  "state": "done",
                  "finished": "2026-12-20T03:17:00Z"
                },
                {
                  "id": "gating",
                  "name": "the gating test's manifest cases",
                  "state": "done",
                  "finished": "2026-12-20T03:17:00Z"
                },
                {
                  "id": "scripts",
                  "name": "the test scripts and the gating case that binds each set to its script",
                  "state": "done",
                  "finished": "2026-12-20T03:17:14Z"
                }
              ],
              "ref": "plan.md#s2--the-package-and-its-test-sets",
              "started": "2026-12-20T03:16:36Z",
              "finished": "2026-12-20T03:17:14Z",
              "report": "dashboards-js is an empty, private package at 0.1.0-SNAPSHOT with a folder for each of the six test sets. The gating test holds its manifest to six points of the design (name, ES modules, private, the Node floor, no dependency at run time, the version form). npm test and each of the six set scripts pass with nothing installed on Node 22.24.0: six tests in the gating set, none in the other five."
            },
            {
              "id": "S3",
              "name": "The type check",
              "state": "done",
              "rows": [
                "type-check",
                "js-package",
                "test-sets"
              ],
              "brief": "A pinned compiler that checks the package's JSDoc, from a lock file that installs it on every system",
              "kind": "work",
              "steps": [
                {
                  "id": "pins",
                  "name": "the checker and the Node type definitions, pinned exactly",
                  "state": "done",
                  "finished": "2026-12-20T03:17:21Z"
                },
                {
                  "id": "lock",
                  "name": "the lock file, from a clean tree",
                  "state": "done",
                  "finished": "2026-12-20T03:17:26Z"
                },
                {
                  "id": "config",
                  "name": "tsconfig.json, the typecheck script, the gating test of tsconfig.json and the manifest's case on the typecheck script",
                  "state": "done",
                  "finished": "2026-12-20T03:17:39Z"
                },
                {
                  "id": "lock-case",
                  "name": "the gating cases for exact pins and the lock file, the lock file's in a test file of its own",
                  "state": "done",
                  "finished": "2026-12-20T03:17:39Z"
                }
              ],
              "ref": "plan.md#s3--the-type-check",
              "started": "2026-12-20T03:17:14Z",
              "finished": "2026-12-20T03:17:46Z",
              "report": "The type check is in place: TypeScript 7.1.2 and the Node 22 type definitions 22.20.8, each pinned exactly, with a lock file written from a tree with no node_modules that lists all 21 compiler packages with their system and processor. TypeScript 7.1.2 accepted every option and library name of the configuration, and npm run typecheck passes with the gating test as its one input. The gating test gained two cases, exact pins and a complete lock file: eight tests pass."
            },
            {
              "id": "S4",
              "name": "Continuous integration",
              "state": "done",
              "rows": [
                "ci-job"
              ],
              "brief": "One job in two runs, on Linux and on Windows at the Node floor, named as the two checks the ruleset on main requires",
              "kind": "work",
              "steps": [
                {
                  "id": "workflow",
                  "name": "the workflow and its two runs",
                  "state": "done",
                  "finished": "2026-12-20T03:17:59Z"
                },
                {
                  "id": "pins",
                  "name": "the actions pinned to release commits",
                  "state": "done",
                  "finished": "2026-12-20T03:17:59Z"
                }
              ],
              "ref": "plan.md#s4--continuous-integration",
              "started": "2026-12-20T03:17:46Z",
              "finished": "2026-12-20T03:17:59Z",
              "report": "The workflow .github/workflows/ci.yml runs one job, dashboards-js, in two runs, Linux and Windows, at Node 22.12.0: every test set with nothing installed, then on Windows the install from the lock file and the type check. Both actions are pinned to their release commits, and both tags (actions/checkout v7.0.1, actions/setup-node v7.2.0) still name the commits the plan read. The workflow has not run: it first runs when the change is pushed."
            },
            {
              "id": "S5",
              "name": "The documents",
              "state": "done",
              "rows": [
                "readme",
                "changelog",
                "contributing",
                "contract-docs-folders",
                "repository-settings"
              ],
              "brief": "The README, the CHANGELOG, the contributing guide with the version lines and settings, and the two folder READMEs",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "README.md",
                  "state": "done",
                  "finished": "2026-12-20T03:18:24Z"
                },
                {
                  "id": "changelog",
                  "name": "CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-20T03:18:24Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md, with the settings to apply",
                  "state": "done",
                  "finished": "2026-12-20T03:18:51Z"
                },
                {
                  "id": "folders",
                  "name": "contract/README.md and docs/README.md",
                  "state": "done",
                  "finished": "2026-12-20T03:19:00Z"
                }
              ],
              "ref": "plan.md#s5--the-documents",
              "started": "2026-12-20T03:17:59Z",
              "finished": "2026-12-20T03:19:00Z",
              "report": "The five documents are written: the README as the first account of the project (the four modules as planned, only dashboards-js existing, and its commands), the CHANGELOG in the Keep a Changelog layout with this unit's entry under Unreleased, the contributing guide (layout, coding rules, commands, the lock file, continuous integration, commit scopes, the four version lines and the repository settings in place, to apply and later), and the READMEs of contract/ and docs/."
            },
            {
              "id": "S6",
              "name": "The checks",
              "state": "done",
              "rows": [],
              "brief": "The test sets pass from a clean copy with Node alone, the type check passes and fails on a planted error, and the scan and the links are clean",
              "kind": "check",
              "steps": [
                {
                  "id": "clean-clone",
                  "name": "the test sets from a clean copy of the tree, with Node alone",
                  "state": "done",
                  "finished": "2026-12-20T03:19:09Z"
                },
                {
                  "id": "install",
                  "name": "npm ci from the lock file",
                  "state": "done",
                  "finished": "2026-12-20T03:19:10Z"
                },
                {
                  "id": "typecheck",
                  "name": "the type check passes, and fails on a planted error",
                  "state": "done",
                  "finished": "2026-12-20T03:19:11Z"
                },
                {
                  "id": "scan",
                  "name": "the commit scan and the word search",
                  "state": "done",
                  "finished": "2026-12-20T03:19:40Z"
                },
                {
                  "id": "links",
                  "name": "every link resolves",
                  "state": "done",
                  "finished": "2026-12-20T03:20:27Z"
                }
              ],
              "ref": "plan.md#s6--the-checks",
              "started": "2026-12-20T03:19:00Z",
              "finished": "2026-12-20T03:20:34Z",
              "report": "The checks pass as far as they could run here. From a clean copy of the tree, on Linux with Node 22.24.0 and nothing installed, npm test and each of the six set scripts pass (eight gating tests, none in the other five sets). npm ci installs from the lock file with exactly one compiler package, the type check passes, and a planted type error fails it with TS2322. Each of the eight gating cases was seen failing once on a changed copy, with its own message. The commit scan with every list finds nothing in the files written, the word search for the names the design has yet to add to the vocabulary finds none, and every relative link and anchor resolves. Not confirmed here: nothing ran on Node 22.12.0 or on Windows, the workflow has not run, and of the eleven outside links only the three to this repository answered; the seven to the organization's other repositories were checked against local checkouts, and the link to Keep a Changelog was not checked.",
              "result": "passed"
            }
          ],
          "remediation": {
            "pass": 3,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Revise the plan for the test finding",
                "state": "done",
                "started": "2026-12-20T12:37:46Z",
                "finished": "2026-12-20T12:59:09Z",
                "report": "The plan now has the test of the type check settings refuse a settings file that names its options block more than once, however the name is written, since the compiler would read both blocks."
              },
              {
                "name": "Build the test fix",
                "state": "done",
                "started": "2026-12-20T12:59:09Z",
                "finished": "2026-12-20T13:01:00Z",
                "report": "The gating case \"holds every setting itself\" of tsconfig.test.js now also fails a tsconfig.json that names the key compilerOptions more than once, at any depth and however the name is spelt, since the compiler merges two such objects and the test reads only the last; CONTRIBUTING.md states the rule, and the deviation record was rewritten to the tree as it stands. Still fifteen gating cases in three files. On Linux with Node 22.24.0, from a clean copy: with nothing installed npm test passed 15 of 15 and each set script passed; after npm ci the type check exited 0 and a planted type error failed it with TS2322. A second compilerOptions object above the first, the same with its key spelt with an escape, and an extends field each failed that case alone; a second object below the first failed all five cases of the file; every change removed, all fifteen passed again. The naming scan found nothing in the three changed files, and the fourteen relative links of the built documents resolve. Nothing ran on Windows or on Node 22.12.0."
              }
            ]
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-20T13:02:44Z",
                "finished": "2026-12-20T13:13:24Z",
                "report": "The documentation check found ten places where a comment in the workflow, the editor settings or a gating test gives no reason or an inexact one. They are being corrected; no behaviour changes."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile the documentation",
                "state": "done",
                "started": "2026-12-20T13:13:24Z",
                "finished": "2026-12-20T13:27:07Z",
                "report": "The comments of the workflow, the root files and the gating tests now give each setting its reason, exactly; no behaviour changed, and the fifteen gating tests and the type check still pass. The plan is reconciled with the build next."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan and its consequences",
                "state": "done",
                "started": "2026-12-20T13:27:07Z",
                "finished": "2026-12-20T13:49:38Z",
                "report": "The record of the build and the consequences are reconciled with the tree: seven of the eight acceptance items are met, and the eighth, the two runs on Linux and Windows, is settled by the pull request. Each assumption has its outcome or the follow-up that confirms it, and no point is left open."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-20T13:49:38Z",
                "finished": "2026-12-20T13:51:48Z",
                "report": "The README and the CHANGELOG entry hold against the tree as built and needed no change; two sentences of CONTRIBUTING were made exact, on the ruleset and on one compiler check."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-20T13:51:50Z",
                "finished": "2026-12-20T14:04:42Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-20T14:04:42Z",
                "finished": "2026-12-20T14:04:46Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-20T01:34:57Z",
                "endedBy": "sized",
                "to": "interview"
              }
            ],
            "interview": [
              {
                "since": "2026-12-20T01:34:57Z",
                "ended": "2026-12-20T02:11:12Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "sized",
                  "at": "2026-12-20T01:34:57Z"
                },
                "detail": "Sized; the interview starts."
              }
            ],
            "research": [
              {
                "since": "2026-12-20T02:11:12Z",
                "ended": "2026-12-20T02:34:50Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-20T02:22:56Z"
                },
                "detail": "Research: verifying 1 finding.",
                "research": {
                  "phase": "complete",
                  "drafted": 1,
                  "since": {
                    "planning": "2026-12-20T02:11:12Z",
                    "research": "2026-12-20T02:11:20Z",
                    "verification": "2026-12-20T02:22:56Z",
                    "complete": "2026-12-20T02:34:50Z"
                  }
                },
                "questions": [
                  {
                    "question": "jsdoc-type-check",
                    "rows": [
                      "type-check"
                    ],
                    "findings": "research/jsdoc-type-check.md",
                    "state": "complete",
                    "started": "2026-12-20T02:11:20Z",
                    "returned": "2026-12-20T02:22:53Z"
                  }
                ]
              }
            ],
            "plan": [
              {
                "since": "2026-12-20T02:34:50Z",
                "ended": "2026-12-20T03:14:57Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-20T03:14:09Z"
                },
                "detail": "The consequences record no published artifact, a change made only of new files but the rewritten README, what each later unit takes from this one, the two issues it unblocks, and five follow-ups, among them the repository settings to apply by hand.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-20T02:34:50Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-20T02:34:50Z",
                      "finished": "2026-12-20T02:45:35Z",
                      "report": "The unit holds against the repository as it stands, with no change to its scope, and the research settles the type check on the current TypeScript line, pinned exactly."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-20T02:45:35Z",
                      "finished": "2026-12-20T02:55:25Z",
                      "report": "The draft builds the repository in six stages: the root files, an empty private dashboards-js package with six test sets and one gating test of its manifest and lock file, a type check pinned to TypeScript 7.1.2, one continuous-integration job run on Linux and on Windows at Node 22, the documents, and a final check."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-20T02:55:25Z",
                      "finished": "2026-12-20T03:07:47Z",
                      "report": "The plan matches the design and the seams of the later units; the check added a gating case for exact pins, made the clean-tree check run before any commit, stated what later units' tests may rely on and fixed wording in the contributing guide, and accepted the plan.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-20T03:07:47Z",
                      "finished": "2026-12-20T03:14:09Z",
                      "report": "The consequences record no published artifact, a change made only of new files but the rewritten README, what each later unit takes from this one, the two issues it unblocks, and five follow-ups, among them the repository settings to apply by hand."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-20T03:14:09Z",
                      "finished": "2026-12-20T03:14:57Z",
                      "report": "The plan is accepted with no call left open: six stages, from the root files to a final check, and what the change leaves behind is recorded."
                    }
                  ]
                }
              }
            ],
            "branch": [
              {
                "since": "2026-12-20T03:14:57Z",
                "ended": "2026-12-20T03:15:00Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-20T03:14:57Z"
                },
                "detail": "The plan is accepted with no call left open: six stages, from the root files to a final check, and what the change leaves behind is recorded.",
                "branch": "feat/issue-4-repository-foundation"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-20T03:15:00Z",
                "ended": "2026-12-20T03:22:33Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-20T03:20:34Z",
                  "note": "S6 reported done; Quality Review next"
                },
                "detail": "The checks pass as far as they could run here. From a clean copy of the tree, on Linux with Node 22.24.0 and nothing installed, npm test and each of the six set scripts pass (eight gating tests, none in the other five sets). npm ci installs from the lock file with exactly one compiler package, the type check passes, and a planted type error fails it with TS2322. Each of the eight gating cases was seen failing once on a changed copy, with its own message. The commit scan with every list finds nothing in the files written, the word search for the names the design has yet to add to the vocabulary finds none, and every relative link and anchor resolves. Not confirmed here: nothing ran on Node 22.12.0 or on Windows, the workflow has not run, and of the eleven outside links only the three to this repository answered; the seven to the organization's other repositories were checked against local checkouts, and the link to Keep a Changelog was not checked.",
                "stages": [
                  {
                    "id": "S1",
                    "name": "The root files",
                    "state": "done",
                    "rows": [
                      "root-files"
                    ],
                    "brief": "Line endings, ignored files and editor settings that every later file follows",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "gitattributes",
                        "name": ".gitattributes",
                        "state": "done",
                        "finished": "2026-12-20T03:16:36Z"
                      },
                      {
                        "id": "gitignore",
                        "name": ".gitignore",
                        "state": "done",
                        "finished": "2026-12-20T03:16:36Z"
                      },
                      {
                        "id": "editorconfig",
                        "name": ".editorconfig",
                        "state": "done",
                        "finished": "2026-12-20T03:16:36Z"
                      }
                    ],
                    "ref": "plan.md#s1--the-root-files",
                    "started": "2026-12-20T03:15:00Z",
                    "finished": "2026-12-20T03:16:36Z",
                    "report": "The three root files are in place: .gitattributes gives every text file LF endings on every system, .gitignore keeps node_modules and editor files out and leaves bin/ as source, and .editorconfig sets two spaces, four for Kotlin, and 120 columns."
                  },
                  {
                    "id": "S2",
                    "name": "The package and its test sets",
                    "state": "done",
                    "rows": [
                      "js-package",
                      "test-sets"
                    ],
                    "brief": "An empty, private package whose six test sets run with Node alone, its manifest held to module 1's design",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "manifest",
                        "name": "the package's manifest",
                        "state": "done",
                        "finished": "2026-12-20T03:17:00Z"
                      },
                      {
                        "id": "sets",
                        "name": "the six set folders",
                        "state": "done",
                        "finished": "2026-12-20T03:17:00Z"
                      },
                      {
                        "id": "gating",
                        "name": "the gating test's manifest cases",
                        "state": "done",
                        "finished": "2026-12-20T03:17:00Z"
                      },
                      {
                        "id": "scripts",
                        "name": "the test scripts",
                        "state": "done",
                        "finished": "2026-12-20T03:17:14Z"
                      }
                    ],
                    "ref": "plan.md#s2--the-package-and-its-test-sets",
                    "started": "2026-12-20T03:16:36Z",
                    "finished": "2026-12-20T03:17:14Z",
                    "report": "dashboards-js is an empty, private package at 0.1.0-SNAPSHOT with a folder for each of the six test sets. The gating test holds its manifest to six points of the design (name, ES modules, private, the Node floor, no dependency at run time, the version form). npm test and each of the six set scripts pass with nothing installed on Node 22.24.0: six tests in the gating set, none in the other five."
                  },
                  {
                    "id": "S3",
                    "name": "The type check",
                    "state": "done",
                    "rows": [
                      "type-check",
                      "js-package",
                      "test-sets"
                    ],
                    "brief": "A pinned compiler that checks the package's JSDoc, from a lock file that installs it on every system",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "pins",
                        "name": "the checker and the Node type definitions, pinned exactly",
                        "state": "done",
                        "finished": "2026-12-20T03:17:21Z"
                      },
                      {
                        "id": "lock",
                        "name": "the lock file, from a clean tree",
                        "state": "done",
                        "finished": "2026-12-20T03:17:26Z"
                      },
                      {
                        "id": "config",
                        "name": "tsconfig.json and the typecheck script",
                        "state": "done",
                        "finished": "2026-12-20T03:17:39Z"
                      },
                      {
                        "id": "lock-case",
                        "name": "the gating test's cases for exact pins and the lock file",
                        "state": "done",
                        "finished": "2026-12-20T03:17:39Z"
                      }
                    ],
                    "ref": "plan.md#s3--the-type-check",
                    "started": "2026-12-20T03:17:14Z",
                    "finished": "2026-12-20T03:17:46Z",
                    "report": "The type check is in place: TypeScript 7.1.2 and the Node 22 type definitions 22.20.8, each pinned exactly, with a lock file written from a tree with no node_modules that lists all 21 compiler packages with their system and processor. TypeScript 7.1.2 accepted every option and library name of the configuration, and npm run typecheck passes with the gating test as its one input. The gating test gained two cases, exact pins and a complete lock file: eight tests pass."
                  },
                  {
                    "id": "S4",
                    "name": "Continuous integration",
                    "state": "done",
                    "rows": [
                      "ci-job"
                    ],
                    "brief": "One job in two runs, on Linux and on Windows at the Node floor, named as the two checks the ruleset on main requires",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "workflow",
                        "name": "the workflow and its two runs",
                        "state": "done",
                        "finished": "2026-12-20T03:17:59Z"
                      },
                      {
                        "id": "pins",
                        "name": "the actions pinned to release commits",
                        "state": "done",
                        "finished": "2026-12-20T03:17:59Z"
                      }
                    ],
                    "ref": "plan.md#s4--continuous-integration",
                    "started": "2026-12-20T03:17:46Z",
                    "finished": "2026-12-20T03:17:59Z",
                    "report": "The workflow .github/workflows/ci.yml runs one job, dashboards-js, in two runs, Linux and Windows, at Node 22.12.0: every test set with nothing installed, then on Windows the install from the lock file and the type check. Both actions are pinned to their release commits, and both tags (actions/checkout v7.0.1, actions/setup-node v7.2.0) still name the commits the plan read. The workflow has not run: it first runs when the change is pushed."
                  },
                  {
                    "id": "S5",
                    "name": "The documents",
                    "state": "done",
                    "rows": [
                      "readme",
                      "changelog",
                      "contributing",
                      "contract-docs-folders",
                      "repository-settings"
                    ],
                    "brief": "The README, the CHANGELOG, the contributing guide with the version lines and settings, and the two folder READMEs",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "readme",
                        "name": "README.md",
                        "state": "done",
                        "finished": "2026-12-20T03:18:24Z"
                      },
                      {
                        "id": "changelog",
                        "name": "CHANGELOG.md",
                        "state": "done",
                        "finished": "2026-12-20T03:18:24Z"
                      },
                      {
                        "id": "contributing",
                        "name": "CONTRIBUTING.md, with the settings to apply",
                        "state": "done",
                        "finished": "2026-12-20T03:18:51Z"
                      },
                      {
                        "id": "folders",
                        "name": "contract/README.md and docs/README.md",
                        "state": "done",
                        "finished": "2026-12-20T03:19:00Z"
                      }
                    ],
                    "ref": "plan.md#s5--the-documents",
                    "started": "2026-12-20T03:17:59Z",
                    "finished": "2026-12-20T03:19:00Z",
                    "report": "The five documents are written: the README as the first account of the project (the four modules as planned, only dashboards-js existing, and its commands), the CHANGELOG in the Keep a Changelog layout with this unit's entry under Unreleased, the contributing guide (layout, coding rules, commands, the lock file, continuous integration, commit scopes, the four version lines and the repository settings in place, to apply and later), and the READMEs of contract/ and docs/."
                  },
                  {
                    "id": "S6",
                    "name": "The checks",
                    "state": "done",
                    "rows": [],
                    "brief": "The test sets pass from a clean copy with Node alone, the type check passes and fails on a planted error, and the scan and the links are clean",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "clean-clone",
                        "name": "the test sets from a clean copy of the tree, with Node alone",
                        "state": "done",
                        "finished": "2026-12-20T03:19:09Z"
                      },
                      {
                        "id": "install",
                        "name": "npm ci from the lock file",
                        "state": "done",
                        "finished": "2026-12-20T03:19:10Z"
                      },
                      {
                        "id": "typecheck",
                        "name": "the type check passes, and fails on a planted error",
                        "state": "done",
                        "finished": "2026-12-20T03:19:11Z"
                      },
                      {
                        "id": "scan",
                        "name": "the commit scan and the word search",
                        "state": "done",
                        "finished": "2026-12-20T03:19:40Z"
                      },
                      {
                        "id": "links",
                        "name": "every link resolves",
                        "state": "done",
                        "finished": "2026-12-20T03:20:27Z"
                      }
                    ],
                    "ref": "plan.md#s6--the-checks",
                    "started": "2026-12-20T03:19:00Z",
                    "finished": "2026-12-20T03:20:34Z",
                    "report": "The checks pass as far as they could run here. From a clean copy of the tree, on Linux with Node 22.24.0 and nothing installed, npm test and each of the six set scripts pass (eight gating tests, none in the other five sets). npm ci installs from the lock file with exactly one compiler package, the type check passes, and a planted type error fails it with TS2322. Each of the eight gating cases was seen failing once on a changed copy, with its own message. The commit scan with every list finds nothing in the files written, the word search for the names the design has yet to add to the vocabulary finds none, and every relative link and anchor resolves. Not confirmed here: nothing ran on Node 22.12.0 or on Windows, the workflow has not run, and of the eleven outside links only the three to this repository answered; the seven to the organization's other repositories were checked against local checkouts, and the link to Keep a Changelog was not checked.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-20T03:22:33Z",
                "ended": "2026-12-20T03:35:03Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-20T03:22:33Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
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
                  }
                ]
              },
              {
                "since": "2026-12-20T03:58:27Z",
                "ended": "2026-12-20T04:11:08Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-20T03:58:27Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-20T04:41:25Z",
                "ended": "2026-12-20T05:00:22Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-20T04:41:25Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "Quality Review 3 running.",
                "qa": [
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
                    "note": "One test finding and none in the code: a `tsconfig.json` naming `compilerOptions` twice could switch the check off while every case passed. It was held in the test: the case now fails the key named more than once, however it is spelt, and fifteen cases still pass."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-20T03:35:03Z",
                "ended": "2026-12-20T03:58:27Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-20T03:58:25Z",
                  "note": "2 of 2 stages done"
                },
                "detail": "The gating tests now run thirteen cases in three files: the manifest with its test scripts, the lock file, and the type check settings. All pass from a clean copy, and each new case was seen to fail on a wrong input.",
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Revise the plan for the test findings",
                      "state": "done",
                      "finished": "2026-12-20T03:56:05Z",
                      "report": "The plan now takes three of the five test findings: a case that ties each test folder to its script, a test of the type check settings, and the lock-file suite in a file of its own. The package tests still read none of the repository root files, which is recorded as a known gap."
                    },
                    {
                      "name": "Build the test fixes",
                      "state": "done",
                      "started": "2026-12-20T03:56:05Z",
                      "finished": "2026-12-20T03:58:25Z",
                      "report": "The gating tests now run thirteen cases in three files: the manifest with its test scripts, the lock file, and the type check settings. All pass from a clean copy, and each new case was seen to fail on a wrong input."
                    }
                  ]
                },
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
                  }
                ]
              },
              {
                "since": "2026-12-20T04:11:08Z",
                "ended": "2026-12-20T04:41:25Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-20T04:40:57Z",
                  "note": "2 of 2 stages done"
                },
                "detail": "The gating test of tsconfig.json now holds, by name, the settings that keep the type check whole: no extends field, strict and the seven checks set beside it true, none of the checks on by default set to false, and noCheck not true. The manifest's gating test gained a case that holds the typecheck script to tsc -p . exactly. CONTRIBUTING.md names each setting held, and the workflow's opening comment states the rule on the step that runs the test sets. From a clean copy on Linux with Node 22.24.0 and nothing installed, npm test ran 15 cases in three files (9, 1 and 5), all passing, and the five other sets ran none. After npm ci, which installed four packages, the type check exited 0, and exited 2 with TS2322 on a planted error. Each case was seen failing alone under its own change and passing again once the change was removed; skipLibCheck set to false passed every case. The naming scan found nothing in the five changed files, and the 19 relative links resolve. Nothing ran on Windows or on Node 22.12.0.",
                "remediation": {
                  "pass": 2,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Revise the plan for the test finding",
                      "state": "done",
                      "started": "2026-12-20T04:13:18Z",
                      "finished": "2026-12-20T04:38:28Z",
                      "report": "The plan now says exactly what the gating tests hold of the type check: no inherited settings, each of its checks on by name, checking never switched off in the file or in the script. What they do not hold is recorded as a known gap."
                    },
                    {
                      "name": "Build the test fix",
                      "state": "done",
                      "started": "2026-12-20T04:38:28Z",
                      "finished": "2026-12-20T04:40:57Z",
                      "report": "The gating test of tsconfig.json now holds, by name, the settings that keep the type check whole: no extends field, strict and the seven checks set beside it true, none of the checks on by default set to false, and noCheck not true. The manifest's gating test gained a case that holds the typecheck script to tsc -p . exactly. CONTRIBUTING.md names each setting held, and the workflow's opening comment states the rule on the step that runs the test sets. From a clean copy on Linux with Node 22.24.0 and nothing installed, npm test ran 15 cases in three files (9, 1 and 5), all passing, and the five other sets ran none. After npm ci, which installed four packages, the type check exited 0, and exited 2 with TS2322 on a planted error. Each case was seen failing alone under its own change and passing again once the change was removed; skipLibCheck set to false passed every case. The naming scan found nothing in the five changed files, and the 19 relative links resolve. Nothing ran on Windows or on Node 22.12.0."
                    }
                  ]
                },
                "qa": [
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
                  }
                ]
              },
              {
                "since": "2026-12-20T05:00:22Z",
                "ended": "2026-12-20T05:00:36Z",
                "endedBy": "halted",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-20T05:00:22Z",
                  "note": "Quality Review 3: changes-requested"
                },
                "detail": "The code review approves the change; one test finding is left: a settings file that names its options block twice passes the test of the type check settings while the compiler reads both blocks. This was the last review, so the next step is the owner's.",
                "remediation": {
                  "pass": 3
                },
                "qa": [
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
                    "note": "One test finding and none in the code: a `tsconfig.json` naming `compilerOptions` twice could switch the check off while every case passed. It was held in the test: the case now fails the key named more than once, however it is spelt, and fifteen cases still pass."
                  }
                ],
                "held": true,
                "asked": [
                  {
                    "text": "How should the last test finding be cleared: a settings file that names its options block twice passes the test of the type check settings?",
                    "options": [
                      "Hold it in the test: the settings file names its options block once",
                      "Record it as a known gap in the documents",
                      "Leave the change as it stands"
                    ],
                    "answer": null,
                    "asked": "2026-12-20T05:00:36Z",
                    "answered": "2026-12-20T12:37:44Z"
                  }
                ]
              },
              {
                "since": "2026-12-20T12:37:44Z",
                "ended": "2026-12-20T13:02:44Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-20T13:01:00Z",
                  "note": "2 of 2 stages done"
                },
                "detail": "The gating case \"holds every setting itself\" of tsconfig.test.js now also fails a tsconfig.json that names the key compilerOptions more than once, at any depth and however the name is spelt, since the compiler merges two such objects and the test reads only the last; CONTRIBUTING.md states the rule, and the deviation record was rewritten to the tree as it stands. Still fifteen gating cases in three files. On Linux with Node 22.24.0, from a clean copy: with nothing installed npm test passed 15 of 15 and each set script passed; after npm ci the type check exited 0 and a planted type error failed it with TS2322. A second compilerOptions object above the first, the same with its key spelt with an escape, and an extends field each failed that case alone; a second object below the first failed all five cases of the file; every change removed, all fifteen passed again. The naming scan found nothing in the three changed files, and the fourteen relative links of the built documents resolve. Nothing ran on Windows or on Node 22.12.0.",
                "remediation": {
                  "pass": 3,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Revise the plan for the test finding",
                      "state": "done",
                      "started": "2026-12-20T12:37:46Z",
                      "finished": "2026-12-20T12:59:09Z",
                      "report": "The plan now has the test of the type check settings refuse a settings file that names its options block more than once, however the name is written, since the compiler would read both blocks."
                    },
                    {
                      "name": "Build the test fix",
                      "state": "done",
                      "started": "2026-12-20T12:59:09Z",
                      "finished": "2026-12-20T13:01:00Z",
                      "report": "The gating case \"holds every setting itself\" of tsconfig.test.js now also fails a tsconfig.json that names the key compilerOptions more than once, at any depth and however the name is spelt, since the compiler merges two such objects and the test reads only the last; CONTRIBUTING.md states the rule, and the deviation record was rewritten to the tree as it stands. Still fifteen gating cases in three files. On Linux with Node 22.24.0, from a clean copy: with nothing installed npm test passed 15 of 15 and each set script passed; after npm ci the type check exited 0 and a planted type error failed it with TS2322. A second compilerOptions object above the first, the same with its key spelt with an escape, and an extends field each failed that case alone; a second object below the first failed all five cases of the file; every change removed, all fifteen passed again. The naming scan found nothing in the three changed files, and the fourteen relative links of the built documents resolve. Nothing ran on Windows or on Node 22.12.0."
                    }
                  ]
                },
                "qa": [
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
                ]
              }
            ]
          },
          "rowNames": {
            "readme": "The README",
            "changelog": "The CHANGELOG",
            "contributing": "CONTRIBUTING and the four version lines",
            "root-files": "The repository's root files",
            "js-package": "The `dashboards-js` package",
            "test-sets": "The named test sets",
            "type-check": "The type check",
            "ci-job": "The package's job in continuous integration",
            "contract-docs-folders": "`contract/` and `docs/`, with their READMEs",
            "repository-settings": "The repository settings to apply"
          }
        },
        "tests": {
          "updated": "2026-12-20T13:01:00Z",
          "added": [
            {
              "class": "package.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/package.test.js",
              "tests": 9,
              "rows": [
                "js-package",
                "test-sets",
                "type-check"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T05:00:22Z"
              }
            },
            {
              "class": "package-lock.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/package-lock.test.js",
              "tests": 1,
              "rows": [
                "type-check",
                "js-package",
                "test-sets"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T05:00:22Z"
              }
            },
            {
              "class": "tsconfig.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/tsconfig.test.js",
              "tests": 5,
              "rows": [
                "type-check",
                "test-sets"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T05:00:22Z"
              }
            }
          ],
          "amended": [],
          "relevant": [],
          "rowNames": {
            "js-package": "The `dashboards-js` package",
            "test-sets": "The named test sets",
            "type-check": "The type check"
          }
        },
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
            }
          ],
          "activeMs": 13839000,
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
          "merged": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The repository holds no project files yet. At the baseline it has its licence and a README that is its title alone: no CHANGELOG, no CONTRIBUTING, no package, no continuous integration and none of the folders the design lays out.",
        "evidence": [
          "`README.md:1` at e29c155 — the title alone",
          "`LICENSE` at e29c155 — Apache-2.0, the only other file",
          "`architecture.md` §2 — no public repository of that name on 2026-12-19"
        ],
        "source": "`architecture.md` §2, §5",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-repository-four-lines",
          "name": "One repository for the four modules, each module on a version line of its own",
          "verdict": "accepted",
          "why": "A change to the contract lands once, and each module is still released apart on its own line.",
          "source": "`architecture.md` §5, §8.8",
          "link": "architecture.md#88-the-organizations-rules"
        },
        {
          "id": "repository-per-module",
          "name": "One repository per module",
          "verdict": "declined",
          "why": "A change to the contract would need coordinated landings in several repositories.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the modules had separate owners."
        },
        {
          "id": "line-per-artifact",
          "name": "A version line for every artifact and every application",
          "verdict": "declined",
          "why": "A library split by device family is one library, and the two Compose applications share one UI and the local server's distribution carries the web application's.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the parts of a module came to change at very different paces."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Add the root files: the README, the licence, `CHANGELOG.md` with its Unreleased section, `.gitignore`, `.gitattributes` and `.editorconfig`.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Write `CONTRIBUTING.md`: the four version lines, where each is set, which artifacts share one, the tags and the commands.",
            "ref": "architecture.md#88-the-organizations-rules",
            "excerpt": {
              "ref": "architecture.md#88-the-organizations-rules",
              "heading": "8.8 The organization's rules",
              "paragraph": "What R-133 covers. Module 2 is the repository's multiplatform library: a core module and a desktop module, each an artifact, with `wasmJs` as the target that is not the JVM. The rule's clause that such a library keeps its conventions in an included `build-logic` (`.github/policy/build/multiplatform.md:28-29`) is the one that is revised with the build framework's multiplatform plugin (section 2.6); that revision lands in `.github` before unit 11 does. Modules 3 and 4 are applications (`api.md:12`): they publish nothing to Maven Central, and every other rule holds for them, the Java floor, the …",
              "hash": "fe88fcb20194"
            }
          },
          {
            "text": "Lay `dashboards-js/` as an empty package at `0.1.0-SNAPSHOT`, with one folder per named test set, its type check and its job in continuous integration.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Lay `contract/` and `docs/` as empty folders, each with its README.",
            "ref": "architecture.md#5-the-repositorys-layout",
            "excerpt": {
              "ref": "architecture.md#5-the-repositorys-layout",
              "heading": "5. The repository's layout",
              "paragraph": "The dot stands in the repository's name alone. Every build identity leaves it out: the Gradle root project `dashboards`, the artifacts `dashboards-*` under the group `io.github.spartanlaboratories`, the packages under `com.spartanlabs.dashboards`, and the npm name `@spartanlaboratories/dashboards`. The repository is public, under Apache-2.0, as SpartanUI and SpartanGraphics are.",
              "hash": "ecbe5d855f76"
            }
          },
          {
            "text": "Name the repository settings to apply.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "#4's run has started; it is not merged yet."
      }
    },
    {
      "id": "contract",
      "group": "Contract",
      "name": "The contract",
      "system": "contract",
      "where": "`contract/`",
      "unit": {
        "n": 2,
        "slug": "contract",
        "issue": 5,
        "blockedBy": [
          4
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No form of a board exists between its data and its markup. Each template holds its renderer as inline script that builds markup straight from the data, so there is no element tree, no schema for one, no store layout and no fixture two definitions could be held to.",
        "evidence": [
          "`architecture.md` §2.1 — `templates/work/dashboard.html:1766` onward: the renderer inline, in a file of 5,630 lines",
          "`architecture.md` §2.1 — the five templates, 14,689 lines together"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "contract-folder",
          "name": "The contract as a folder at the root, data only, each language writing its types by hand against the same schemas and fixtures",
          "verdict": "accepted",
          "why": "Both toolchains read it as files, neither module owns it, and nothing is generated from it.",
          "source": "`architecture.md` §6.1",
          "link": "architecture.md#61-the-contract-contract"
        },
        {
          "id": "contract-in-js",
          "name": "The contract inside `dashboards-js`",
          "verdict": "declined",
          "why": "The Kotlin tests would reach into another module's folder, and the contract would read as that module's property.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "generated-types",
          "name": "The Kotlin types generated from the schema, or the schema from the Kotlin types",
          "verdict": "declined",
          "why": "It adds a generator to the build, and the closed vocabulary keeps the contract small enough to write twice and hold to fixtures.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "Once the contract is no longer small enough to write twice."
        },
        {
          "id": "data-schemas",
          "name": "The boards' data stated in the contract, as schemas",
          "verdict": "declined",
          "why": "The data's shapes belong to the dashboards skill and change with it: a schema here would be a third statement of them, kept by hand.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "Once the data rules live in this repository (F2, F5)."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Write `board-elements/1` and `board-index/1` as JSON Schema.",
            "ref": "architecture.md#61-the-contract-contract",
            "excerpt": {
              "ref": "architecture.md#61-the-contract-contract",
              "heading": "6.1 The contract (`contract/`)",
              "paragraph": "Responsibility. States the form of the documents the modules exchange or are held to, and nothing about any one board. · Owns. · `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a Group places its children (in a column, in a wrapping line, in a …",
              "hash": "4e26a7d790bd"
            }
          },
          {
            "text": "State the store layout, the token sets and the palette.",
            "ref": "architecture.md#61-the-contract-contract",
            "excerpt": {
              "ref": "architecture.md#61-the-contract-contract",
              "heading": "6.1 The contract (`contract/`)",
              "paragraph": "Responsibility. States the form of the documents the modules exchange or are held to, and nothing about any one board. · Owns. · `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a Group places its children (in a column, in a wrapping line, in a …",
              "hash": "4e26a7d790bd"
            }
          },
          {
            "text": "Add hand-written valid and invalid fixtures, every element kind in at least one valid tree.",
            "ref": "architecture.md#61-the-contract-contract",
            "excerpt": {
              "ref": "architecture.md#61-the-contract-contract",
              "heading": "6.1 The contract (`contract/`)",
              "paragraph": "Responsibility. States the form of the documents the modules exchange or are held to, and nothing about any one board. · Owns. · `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a Group places its children (in a column, in a wrapping line, in a …",
              "hash": "4e26a7d790bd"
            }
          },
          {
            "text": "State the rule for versions: a document names its schema, and a reader accepts its major.",
            "ref": "architecture.md#61-the-contract-contract",
            "excerpt": {
              "ref": "architecture.md#61-the-contract-contract",
              "heading": "6.1 The contract (`contract/`)",
              "paragraph": "Responsibility. States the form of the documents the modules exchange or are held to, and nothing about any one board. · Owns. · `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a Group places its children (in a column, in a wrapping line, in a …",
              "hash": "4e26a7d790bd"
            }
          },
          {
            "text": "Check the element kinds against the vocabulary's terms.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #5; its run has not started."
      }
    },
    {
      "id": "js-elements",
      "group": "dashboards-js",
      "name": "Elements and the board-kind registry, in JavaScript",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`, `src/kinds/`",
      "unit": {
        "n": 3,
        "slug": "js-elements",
        "issue": 6,
        "blockedBy": [
          5
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing builds or checks an element tree, and nothing names a kind of board apart from the code that draws it. The kinds that data and scripts tell apart are read only by the templates' inline scripts and the skill's Node scripts.",
        "evidence": [
          "`architecture.md` §2.1 — `boards.md:34-38`, `system/scripts/check-board.js:8`: the kinds `plan-board`, `work-board` and `org-work-board`",
          "`architecture.md` §2.1 — what reads a board's data is JavaScript alone"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "plain-js-pure",
          "name": "Plain JavaScript in ES modules with JSDoc types, Elements and Board kinds pure: no file and no clock read",
          "verdict": "accepted",
          "why": "The module needs nothing at run time, and the same code can later run in a board's own script.",
          "source": "`architecture.md` §6.2",
          "link": "architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "kotlin-to-js",
          "name": "One Kotlin source, compiled to JavaScript for the HTML boards",
          "verdict": "declined",
          "why": "It needs a Kotlin/JS target, puts a Kotlin build in front of scripts that run with Node alone, and puts the Kotlin runtime into boards that must stay self-contained.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the JavaScript module were to be retired."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Build the Elements system: one constructor per element kind returning plain immutable values, and the validation of a tree against the contract, returning a list of problems.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Build the Board kinds system with no kind registered: the registry's interface, and which kind a data document belongs to by the schema it names.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Test both on the contract's fixtures.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #6; its run has not started."
      }
    },
    {
      "id": "js-preview",
      "group": "dashboards-js",
      "name": "The plain HTML preview",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/preview/`",
      "unit": {
        "n": 4,
        "slug": "js-preview",
        "issue": 7,
        "blockedBy": [
          6
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No element tree can be looked at. What draws a board is inside its template, so a board can be seen only through its own renderer.",
        "evidence": [
          "`architecture.md` §2.1 — what draws a board is inside its template: inline script building markup from the data"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "generic-preview",
          "name": "A generic drawing of each element kind, as one plain self-contained HTML file to look at",
          "verdict": "accepted",
          "why": "Any valid tree can be looked at before any application exists, and it replaces no template, as it is not a board.",
          "source": "`architecture.md` §6.2",
          "link": "architecture.md#62-module-1-dashboards-js"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Build the Preview system: any valid tree as one self-contained file, each element kind drawn generically.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Add the `preview` command.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #7; its run has not started."
      }
    },
    {
      "id": "js-work-board",
      "group": "dashboards-js",
      "name": "The repository work board's JavaScript definition",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/work-board/` · `contract/fixtures/`",
      "unit": {
        "n": 5,
        "slug": "js-work-board",
        "issue": 8,
        "blockedBy": [
          6
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The repository work board exists only as its template plus data. `board.json` (`work-board/1`) is written by its generator and drawn by the template's inline script, and nothing turns it into elements.",
        "evidence": [
          "`architecture.md` §2.1 — `templates/work/board.json:3`: `work-board/1`",
          "`architecture.md` §2.1 — `plan/scripts/board.js:1-4`: the generator"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "definitions-both-languages",
          "name": "A board definition per kind in module 1, and one in Kotlin, both held to the same golden trees",
          "verdict": "accepted",
          "why": "Module 1 shows a real board, and the Kotlin definitions have something exact to be equal to.",
          "source": "`architecture.md` §1, §6.2",
          "link": "architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "no-js-definitions",
          "name": "Module 1 without board definitions",
          "verdict": "declined",
          "why": "Module 1 would show no real board, nothing of a board's logic could be built until the build framework is ready, and the Kotlin definitions would have nothing exact to be equal to.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the HTML boards were never to draw from the tree and the Kotlin modules did not have to wait for the build framework."
        },
        {
          "id": "logic-once-in-js",
          "name": "Each board's logic once, in JavaScript, the Kotlin applications drawing the trees its tooling writes",
          "verdict": "declined",
          "why": "It does not fit Kotlin modules that hold and need no JavaScript.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If one home for every rule of a board mattered more than Kotlin applications that stand alone."
        },
        {
          "id": "declarative-language",
          "name": "A declarative language for board definitions, interpreted in both languages",
          "verdict": "declined",
          "why": "The boards' displays are too particular for a language that stays small.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the boards settled into a few fixed layouts."
        },
        {
          "id": "move-skill-first",
          "name": "Moving the dashboards skill's scripts, templates and verification in first",
          "verdict": "declined",
          "why": "It moves the code every board on the machine depends on before anything has proven the abstractions, and every file would have to be reworded as it moves.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Read `board.json` (`work-board/1`), check it and turn it into its tree: its Tabs, Rows, Tiles, Legends and inspector entries.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Copy the skill's work-board fixtures into the contract, under its fixture index.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Write their golden trees, read them through in the preview, and commit them.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #8; its run has not started."
      }
    },
    {
      "id": "js-org-work-board",
      "group": "dashboards-js",
      "name": "The org work board's JavaScript definition",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/org-work-board/`",
      "unit": {
        "n": 6,
        "slug": "js-org-work-board",
        "issue": 9,
        "blockedBy": [
          8
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The org work board exists only as its template plus data. Its data is `org-work-board/2`, while `boards.md` still names `/1`, and nothing turns either into elements.",
        "evidence": [
          "`architecture.md` §2.1 — `plan/scripts/org-board.js:45`, `plan/RULES.md:3050`: `org-work-board/2`",
          "`architecture.md` §2.1 — `boards.md:38` still names `/1`"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "org-on-work-board-parts",
          "name": "`org-work-board/2`, with `/1` read alike, each repository's Rows made through the repository work board's parts",
          "verdict": "accepted",
          "why": "The repository Panels reuse what unit 5 builds, and older data still reads.",
          "source": "`architecture.md` §11",
          "link": "architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Define `org-work-board/2`, reading `/1` alike: the organization and repository Panels, each repository's Rows through unit 5's parts, and the Ideas Panel.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Add its fixture and its golden tree.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #9; its run has not started."
      }
    },
    {
      "id": "js-plan-board-core",
      "group": "dashboards-js",
      "name": "The issue and tracking boards in JavaScript: the board itself",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "unit": {
        "n": 7,
        "slug": "js-plan-board-core",
        "issue": 10,
        "blockedBy": [
          8
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The issue and tracking boards exist only as their template plus data. `plan.json` (`plan-board/1`) is drawn by inline script in a template of 5,630 lines, and nothing turns it into elements.",
        "evidence": [
          "`architecture.md` §2.1 — `templates/work/plan.json:3`: `plan-board/1`",
          "`architecture.md` §2.1 — `templates/work/dashboard.html:1766` onward"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "plan-board-in-two",
          "name": "One definition of `plan-board/1` for both boards, the board itself first and its remaining Tabs in unit 8",
          "verdict": "accepted",
          "why": "Both boards share one kind of data; the golden trees written here grow by the remaining Tabs.",
          "source": "`architecture.md` §11",
          "link": "architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Define the board itself: the header, the WIP Panel with its StepBar and step Panel, the Design Tab's four columns as Rows and Cells, the Timeline Tab with the Timeline Tile and the KPI Tiles, and the inspector entries of a Row and an option.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Add a tracking board's units and chain.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Add their fixtures and golden trees.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #10; its run has not started."
      }
    },
    {
      "id": "js-plan-board-tabs",
      "group": "dashboards-js",
      "name": "The issue and tracking boards in JavaScript: the remaining Tabs",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "unit": {
        "n": 8,
        "slug": "js-plan-board-tabs",
        "issue": 11,
        "blockedBy": [
          10
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The issue and tracking boards' other Tabs have no definition either. They are drawn only by the template's inline script.",
        "evidence": [
          "`architecture.md` §2.1 — `templates/work/dashboard.html:1766` onward: every Tab drawn by the template's own renderer"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "tabs-source-left",
          "name": "The remaining Tabs in a unit of their own, the Source Tab's plan forms left to the HTML board",
          "verdict": "accepted",
          "why": "The plan forms are not in the first applications (F7), and the HTML board keeps them.",
          "source": "`architecture.md` §4, §11",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Add the Decisions Tab, the As built Tab and its sub-Tabs, the Tests Tab and the Context.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Add a tracking board's Landing Order Tab and the Tab of its units' runs.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Leave the Source Tab to the HTML board (F7).",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Grow unit 7's golden trees by them.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #11; its run has not started."
      }
    },
    {
      "id": "js-tooling",
      "group": "dashboards-js",
      "name": "The tooling and the built file",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/cli/`, `bin/`",
      "unit": {
        "n": 9,
        "slug": "js-tooling",
        "issue": 12,
        "blockedBy": [
          8
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing turns one board's data into an elements document from the command line, and no built file carries the abstractions. Today the boards' runtime is the skill's Node scripts, which require one another, with no package manifest.",
        "evidence": [
          "`architecture.md` §2.1 — 43 Node scripts, 17,644 lines",
          "`architecture.md` §2.1 — the skill has no package manifest"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "elements-command-built-file",
          "name": "The `elements` command, and one self-contained file built from the package's own source",
          "verdict": "accepted",
          "why": "A consumer can run or `require` all of module 1 from one file, with nothing published to npm.",
          "source": "`architecture.md` §6.2",
          "link": "architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "trees-committed",
          "name": "Element trees committed beside the boards, or embedded in them",
          "verdict": "declined",
          "why": "Every event of a run would commit a second large derived file, and a clone could hold a tree older than its data.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If boards had to be drawn on a device that can run no definition."
        },
        {
          "id": "store-of-trees",
          "name": "A store of made trees on disk, between what reads the data and what draws",
          "verdict": "declined",
          "why": "Each application makes its trees in process, and a writer on disk would bring a lock, a cache to keep fresh and paths to keep short.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If making a tree were slow (A7), or a program that cannot run a definition had to draw boards."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Build the `elements` command: one board's data into its elements document.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Refuse an option the tooling does not know.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Build the one self-contained file that carries all of module 1, from the package's own source.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #12; its run has not started."
      }
    },
    {
      "id": "js-first-release",
      "group": "Release",
      "name": "Module 1's first release",
      "system": "dashboards-js",
      "where": "`README.md`, `CHANGELOG.md` · the release",
      "unit": {
        "n": 10,
        "slug": "js-first-release",
        "issue": 13,
        "blockedBy": [
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        },
        "versions": "dashboards-js 0.1.0 (first release)"
      },
      "gap": {
        "kind": "missing",
        "summary": "No module of the repository has been released. There is no CHANGELOG and no tag, and the CHANGELOG rule gives no section to a module that is released and not published.",
        "evidence": [
          "`README.md:1` at e29c155 — no CHANGELOG beside it",
          "`architecture.md` §8.8 — `.github/policy/documentation/readme-changelog.md:24-25`"
        ],
        "source": "`architecture.md` §2, §8.8",
        "link": "architecture.md#88-the-organizations-rules"
      },
      "options": [
        {
          "id": "module-1-alone",
          "name": "Module 1 released alone at `0.1.0`, its built file attached to the release, nothing on npm, the contract still Experimental",
          "verdict": "accepted",
          "why": "Nothing in module 1 needs Gradle, so it need not wait for the Kotlin modules; the contract graduates only once the Compose applications have drawn every kind.",
          "source": "`architecture.md` §8.8, §9",
          "link": "architecture.md#88-the-organizations-rules"
        },
        {
          "id": "one-version",
          "name": "One version for the whole repository",
          "verdict": "declined",
          "why": "Module 1 would be released only with the Kotlin modules, which wait for the build framework, and a release of an application would move the version of a library whose consumers see no difference.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the modules could only ever be used together."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Release `dashboards-js` at `0.1.0` with its built file attached to the release, and nothing on npm.",
            "ref": "architecture.md#88-the-organizations-rules",
            "excerpt": {
              "ref": "architecture.md#88-the-organizations-rules",
              "heading": "8.8 The organization's rules",
              "paragraph": "What R-133 covers. Module 2 is the repository's multiplatform library: a core module and a desktop module, each an artifact, with `wasmJs` as the target that is not the JVM. The rule's clause that such a library keeps its conventions in an included `build-logic` (`.github/policy/build/multiplatform.md:28-29`) is the one that is revised with the build framework's multiplatform plugin (section 2.6); that revision lands in `.github` before unit 11 does. Modules 3 and 4 are applications (`api.md:12`): they publish nothing to Maven Central, and every other rule holds for them, the Java floor, the …",
              "hash": "fe88fcb20194"
            }
          },
          {
            "text": "Write the README's account of module 1 and its tooling, and the CHANGELOG's section for it.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Check acceptance 1 for module 1, and the JavaScript half of acceptance 2.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "What is built. One repository with four modules.",
              "hash": "d0c07f957cf2"
            }
          },
          {
            "text": "Keep the contract Experimental.",
            "ref": "architecture.md#9-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#9-extension-and-stability",
              "heading": "9. Extension and stability",
              "paragraph": "R-132 applies in this form: the element tree is the mechanism, and what a board shows is the policy of its definition. A new kind of board is a new definition in each language, never a change to the tree. A new way to draw is a new renderer of the tree, never a change to a definition.",
              "hash": "0a42b6fd34fa"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #13; its run has not started."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "none": "The initiative's own consequences are not recorded yet: the tracking issue has no consequences document; each unit's impact is summarised under Units as its plan is accepted.",
    "units": [
      {
        "unit": "repository-foundation",
        "basis": "plan",
        "summary": "The repository's foundation: root files, an empty private `dashboards-js` package with its test sets, type check and two-system continuous integration, and the contract's and the documentation's folders. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "4-repository-foundation/consequences.md",
        "link": "4-repository-foundation/consequences.md#1-published-artifacts"
      }
    ]
  },
  "tests": null,
  "roadmap": null,
  "followUps": [],
  "documents": [
    {
      "label": "Issue #1",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/1",
      "note": "the tracking issue and its sub-issues"
    },
    {
      "label": "Systems design",
      "path": "architecture.md",
      "note": "requirements, current state, the systems, alternatives (§10), decomposition (§11); it covers all four modules"
    },
    {
      "label": "PR #36",
      "path": "https://github.com/SpartanLaboratories/.dashboards/pull/36",
      "note": "the merged design"
    }
  ],
  "notes": {
    "units": "Gap, considered and verdict come from the systems design and are written once. Each unit's own board, in its folder, carries its rows; its as-built cell here fills when it lands. Units 11 to 29 are tracked in #2 and units 30 to 32 in #3, from the same design.",
    "laid": "This board was laid after the design landed and after unit 1's run had started: the planning before it is recorded in the design and its pull request, not on this board.",
    "corrections": [
      {
        "what": "#4's start at 2026-12-20T01:34:57Z recorded on 2026-12-20, after the fact: this board was laid after the unit's run started.",
        "when": "2026-12-20",
        "backfill": {
          "event": "sized",
          "unit": 4,
          "at": "2026-12-20T01:34:57Z"
        }
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
