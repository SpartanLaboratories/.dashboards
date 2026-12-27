/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 11,
  "slug": "11-js-plan-board-tabs",
  "folder": "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs",
  "kind": "issue",
  "title": "The issue and tracking boards in JavaScript: the remaining Tabs",
  "issueTitle": "The issue and tracking boards in JavaScript: the remaining Tabs",
  "function": "The boards of an issue and of a tracking issue, which `dashboards-js` makes from `plan.json` with the Design and Timeline Tabs, gain the rest of what they show: the Decisions Tab, the As built Tab with its sub-Tabs, the Tests Tab and the Context, and, for a tracking issue, the Landing Order Tab and the Tab of its units' runs. The sixteen expected documents of the kind grow by them, which the Kotlin library is held to later. It is unit 8 of #1 and lands after #10; the Source Tab stays with the HTML board.",
  "status": "planned",
  "sized": "2026-12-27T22:24:17Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "2b0dec33d85f1859795f2a7d4bb26f95376d1a84",
    "date": "2026-12-27"
  },
  "asBuilt": null,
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
    "step": "halted",
    "since": "2026-12-27T23:13:14Z",
    "updated": "2026-12-27T23:13:14Z",
    "detail": "The design was checked again against the code, the template and the data at hand and still fits: the remaining Tabs and the Context can be built on the kind as it landed. Two choices of intent are open before the plan is written.",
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
        "text": "How should the board draw the lines a change touched, folder by folder, which the HTML board draws as a PartitionBar under ToggleButtons, two terms the contract does not hold?",
        "options": [
          "ShareBars in Disclosures, the contract as it stands: one ShareBar per level, each folder opening to the ShareBar of its own folders",
          "Boxes in lines on a canvas, the contract as it stands, with the same folders in a list beside it",
          "The contract takes the two terms first, as two new kinds of element",
          "Left to the HTML board, with a follow-up"
        ],
        "answer": null,
        "asked": "2026-12-27T23:13:14Z"
      },
      {
        "text": "Which of the seventeen cases of real data that none of the sixteen fixture boards shows does this unit add to the fixture boards and the expected documents?",
        "options": [
          "All of them, on two further fixture boards",
          "Only those that this unit's own Tabs and Context draw",
          "None: they stay open as a change of their own"
        ],
        "answer": null,
        "asked": "2026-12-27T23:13:14Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "halted",
      "at": "2026-12-27T23:13:14Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-27T22:24:17Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-27T22:24:17Z",
          "ended": "2026-12-27T23:13:14Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-27T22:24:17Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "How should the board draw the lines a change touched, folder by folder, which the HTML board draws as a PartitionBar under ToggleButtons, two terms the contract does not hold?",
              "options": [
                "ShareBars in Disclosures, the contract as it stands: one ShareBar per level, each folder opening to the ShareBar of its own folders",
                "Boxes in lines on a canvas, the contract as it stands, with the same folders in a list beside it",
                "The contract takes the two terms first, as two new kinds of element",
                "Left to the HTML board, with a follow-up"
              ],
              "answer": null,
              "asked": "2026-12-27T23:13:14Z"
            },
            {
              "text": "Which of the seventeen cases of real data that none of the sixteen fixture boards shows does this unit add to the fixture boards and the expected documents?",
              "options": [
                "All of them, on two further fixture boards",
                "Only those that this unit's own Tabs and Context draw",
                "None: they stay open as a change of their own"
              ],
              "answer": null,
              "asked": "2026-12-27T23:13:14Z"
            }
          ],
          "held": true
        }
      ]
    },
    "next": null,
    "qa": [],
    "qaMax": 3,
    "waitingOn": "Two choices: how the lines a change touched are drawn folder by folder, and whether the cases of real data that no fixture board shows are added here.",
    "resume": "interview",
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-27T23:13:14Z",
        "ended": null,
        "by": "halted"
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-27",
      "ref": "../architecture.md#21-the-dashboards-today",
      "note": "unit 8's gaps, from the design's current state, its account of the skill and its decomposition, and what the landing of #10 leaves this unit"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-27",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "the design's choices for these Tabs and the alternatives it weighed; this unit's plan adds its own"
    }
  ],
  "trail": [
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-27",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Two choices: how the lines a change touched are drawn folder by folder, and whether the cases of real data that no fixture board shows are added here.)"
    }
  ],
  "rows": [
    {
      "id": "data-read",
      "group": "Code",
      "name": "The fields the kind reads past",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "The kind passes over the data that the remaining Tabs show. What a change leads to, its tests, its place on the roadmap, its follow-ups, its notes, the lines it changed and each unit's own run are read past, whatever they hold, so no value in them is checked.",
        "evidence": [
          "`../10-js-plan-board-core/plan.md`, \"The data read\" — `impact`, `tests`, `roadmap`, `followUps`, `notes` and the notes of `documents` are read past and never a fault, and so are `asBuilt.footprint` and `unit.run`, `unit.runs`, `unit.tests`, `unit.dates` and `unit.entry`",
          "`../10-js-plan-board-core/consequences.md` §4 — once a field is read, a value of another form refuses a board that is drawn today, so the kind is run over the data files at hand again",
          "`../architecture.md` §12 — the data's shape is the skill's and changes with it"
        ],
        "source": "`../10-js-plan-board-core/consequences.md` §4; `../architecture.md` §12",
        "link": "../10-js-plan-board-core/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "same-reading",
          "name": "The fields read into the same checked model, by the same rules: what the kind knows is checked, what it does not is passed over",
          "verdict": "accepted",
          "why": "One reading serves the whole board, and data it cannot read is reported as a problem in place of being drawn wrongly.",
          "source": "`../architecture.md` §6.2, §12",
          "link": "../architecture.md#12-risks-at-the-systems-level"
        },
        {
          "id": "data-schemas-in-contract",
          "name": "The boards' data stated in the contract, as schemas",
          "verdict": "declined",
          "why": "The skill does not know this repository, so a schema here would be a third statement of its forms, kept by hand.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "Once the data rules live in this repository (F2, F5)."
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "decisions-tab",
      "group": "Code",
      "name": "The Decisions Tab",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "No Tab lists the options of every Row in one place. The Design Tab shows each Row's options in its own Cell, and the list of them all, with its choice of one verdict, is markup alone.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-27, `:3551` — `renderDecisions` writes a line per option, with its Row, its verdict, why, and its source, and a choice of the verdict shown",
          "`dashboards-js/src/boards/plan-board/kind.js:59` at 2b0dec3 — the kind makes two Tabs, `Design` and `Timeline`"
        ],
        "source": "`../architecture.md` §2.1, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "ported-over-same-options",
          "name": "The Tab ported from the template, over the options the kind reads already",
          "verdict": "accepted",
          "why": "A new display is new code over the same elements, never a change to them. An option's state and its entry in the inspector are there from unit 7.",
          "source": "`../architecture.md` §8.1, §9, §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "as-built-tab",
      "group": "Code",
      "name": "The As built Tab and its sub-Tabs",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "What was built, and what it leads to, has no Tab of its own. Its four displays are markup alone: `Final state`, `Who feels it`, `Consequences` and `How it was built`, the last with the Rows against the stages and the lines changed by folder.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-27, `:1641-1643` and `:2001` — the four sub-Tabs, the last on an issue's board alone",
          "the same file, `:3567`, `:3732`, `:3837` and `:3897` — `renderBuilt`, `impactChanges`, `renderImpact` and `renderWho` write the first three; `:4616` and `:4768` begin the two displays of the fourth",
          "`../10-js-plan-board-core/consequences.md` §4 — the template has changed since unit 7 was planned: its As built Tab now says which classes moved from one ABI dump to another"
        ],
        "source": "`../architecture.md` §8.1, §11; `../10-js-plan-board-core/consequences.md` §4",
        "link": "../10-js-plan-board-core/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "tabs-inside-the-tab",
          "name": "The sub-Tabs as Tabs inside the Tab, ported from the template as it stands now",
          "verdict": "accepted",
          "why": "A list of Tabs inside an element is a form the contract has already. What a landing recorded, the lines it changed and the dumps it moved, is drawn from the data and not worked out again.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "tests-tab",
      "group": "Code",
      "name": "The Tests Tab",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "Which tests a change touches, and how they last ran, shows on no board the package makes. The Tab's rules, on the test set of a class and on its latest result, stand in a script of the skill and again in its template.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-27, `:1679-1682`, `:2001` and `:3661` — `renderTests` and the sub-Tabs `By Row`, `Added`, `Amended`, `Relevant` and `Other`; a tracking board sums its units'",
          "`../architecture.md` §2.1 — the Tab's rules are kept twice (`plan/scripts/testslib.js:7`)",
          "`../10-js-plan-board-core/consequences.md` §4 — the template now tells a test class named without its package apart by its test set"
        ],
        "source": "`../architecture.md` §2.1, §8.1, §12",
        "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
      },
      "options": [
        {
          "id": "reading-side-ported",
          "name": "The rules of the Tests Tab ported on their reading side, as this board draws them",
          "verdict": "accepted",
          "why": "The kind draws what the skill's scripts have already written into the data. The scripts stay as they are until F2 gives the rules one source.",
          "source": "`../architecture.md` §8.1, §12",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "context",
      "group": "Code",
      "name": "The Context",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "The board does not say what surrounds its issue. The roadmap it belongs to, its follow-ups, its trail, its documents and its notes stand under the Tabs of the HTML board alone.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-27, `:4042` — `renderContext` writes the Cards `Roadmap`, `Follow-ups and related issues`, `Trail`, `Plans and documents` and `Notes`, and `Roadmap item` on a tracking board that has a parent",
          "`dashboards-js/src/boards/plan-board/kind.js:62` at 2b0dec3 — after its Tabs, inspector and Legends the kind makes a footer of two parts, and no Context",
          "`dashboards-js/src/boards/work-board/context.js:92` at 2b0dec3 — the repository work board has a Context, made as a Panel of Cards"
        ],
        "source": "`../architecture.md` §11; `../10-js-plan-board-core/consequences.md` §4",
        "link": "../10-js-plan-board-core/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "before-the-footer",
          "name": "The Context before the two parts of the footer, its Cards ported from the template",
          "verdict": "accepted",
          "why": "It stands where unit 7 left its place, after every Tab, so no key the expected documents hold changes.",
          "source": "`../10-js-plan-board-core/consequences.md` §4; `../architecture.md` §11",
          "link": "../10-js-plan-board-core/consequences.md#4-sibling-units"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "landing-order-tab",
      "group": "Code",
      "name": "A tracking board's Landing Order Tab",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "Which unit of a tracking issue waits for which is drawn nowhere in the package. The chain in the header gives the units in their order and one state each; the graph of what blocks what, and what waits on a chosen unit, are markup alone.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-27, `:3952` — `renderChain` places the units by the earliest each can start and draws an Arrow for each wait; `:4368` begins what waits on a chosen unit",
          "`dashboards-js/src/boards/plan-board/chain.js` at 2b0dec3 — the units as counts and as a StepBar, with no wait between them",
          "issue #55, open — the kind reads past the work outside a tracking board that a unit waits for, or refuses it"
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "code-over-the-elements",
          "name": "The graph made by the kind's own code over the contract's elements, from the waits the units record",
          "verdict": "accepted",
          "why": "The kind is written in JavaScript first, from the template, and the Kotlin code has something exact to be equal to.",
          "source": "`../architecture.md` §6.2, §8.1, §11",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        },
        {
          "id": "declarative-language",
          "name": "A declarative language for the boards, interpreted in both languages",
          "verdict": "declined",
          "why": "The boards' displays, graphs of what waits on what among them, are too particular for a language that stays small.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the boards settled into a few fixed layouts."
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "units-runs-tab",
      "group": "Code",
      "name": "The Tab of a tracking board's units' runs",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "A tracking board cannot compare the runs of its units. Their landed runs side by side, all their runs on one clock, and the units filed and landed day by day are drawn for the two work boards, and for this board by its template alone.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-27, `:2001` — the Tab `Run record`; `:5101`, `:5274` and `:4597` begin its three displays",
          "`../10-js-plan-board-core/consequences.md` §4 — the Tab shows the three displays that `work-board/record.js`, `runs/clock.js` and `runs/flow.js` draw for the work boards today",
          "issue #50, open — the figure of issues filed and landed can give a later day as the board's date"
        ],
        "source": "`../architecture.md` §11; `../10-js-plan-board-core/consequences.md` §4, §5",
        "link": "../10-js-plan-board-core/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "three-displays-shared",
          "name": "The three displays drawn by the code that draws them for the work boards, from each unit's own run and dates",
          "verdict": "accepted",
          "why": "A run then reads alike on every board that shows it, and no rule of a display is written twice in the package.",
          "source": "`../10-js-plan-board-core/consequences.md` §4; `../architecture.md` §11",
          "link": "../10-js-plan-board-core/consequences.md#4-sibling-units"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "shared-parts",
      "group": "Code",
      "name": "What moves up from the boards of runs",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/`, `dashboards-js/src/boards/runs/`",
      "gap": {
        "kind": "debt",
        "summary": "What the units' runs need stands in the folders of the work boards. The landed runs side by side are in `work-board/`, the clock and the figure of issues filed and landed in `runs/`, and this kind imports nothing from either.",
        "evidence": [
          "`dashboards-js/src/boards/work-board/record.js:60` and `:354` at 2b0dec3 — `landedRuns` and `recordTab`",
          "`dashboards-js/src/boards/runs/clock.js:389` and `dashboards-js/src/boards/runs/flow.js:441` at 2b0dec3 — `clockOf` and `flowOf`; both files import the Rows of the work boards (`runs/row.js`, `runs/states.js`)",
          "`../10-js-plan-board-core/consequences.md` §4 — what the Tab takes of them moves up to `src/boards/`, as unit 7's parts did"
        ],
        "source": "`../10-js-plan-board-core/consequences.md` §4",
        "link": "../10-js-plan-board-core/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "moved-up",
          "name": "What this board needs of them moved up to `src/boards/`, one source for every kind",
          "verdict": "accepted",
          "why": "A display reads alike on every board, and the five expected documents of the work boards hold the move to the byte.",
          "source": "`../10-js-plan-board-core/consequences.md` §4; `../9-js-org-work-board/consequences.md` §4",
          "link": "../10-js-plan-board-core/consequences.md#4-sibling-units"
        },
        {
          "id": "imported-or-copied",
          "name": "The parts imported from the work boards' folders, or copied into this kind's",
          "verdict": "declined",
          "why": "The folder `runs/` holds what the boards of runs alone share, and a copy would be a second place for each rule.",
          "source": "`../9-js-org-work-board/consequences.md` §4",
          "link": "../9-js-org-work-board/consequences.md#4-sibling-units",
          "wins": "If no board but those of runs drew them."
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "expected-documents",
      "group": "Tests",
      "name": "The expected documents grow by the new Tabs",
      "system": "contract",
      "where": "`contract/fixtures/expected/`, `contract/fixtures/boards/`",
      "gap": {
        "kind": "missing",
        "summary": "The sixteen expected documents end at the Timeline Tab. Little of their data feeds the new Tabs, so a rule of these Tabs could differ between JavaScript and Kotlin with every document still equal.",
        "evidence": [
          "`contract/fixtures/boards/` at 2b0dec3 — of the sixteen boards of this kind, three hold an `impact`, two a footprint, one issue's board its tests, one a roadmap and one tracking board its units' runs, tests and dates; none holds the runs of a unit that is a tracking issue itself",
          "`../10-js-plan-board-core/consequences.md` §6 and §7 — the cases of real data that no fixture board shows are left to this unit or to a change of its own",
          "`../architecture.md` §12 — a rule the fixture boards do not exercise can differ between the two languages unseen"
        ],
        "source": "`../architecture.md` §11, §12; `../10-js-plan-board-core/consequences.md` §4, §6, §7",
        "link": "../10-js-plan-board-core/consequences.md#7-known-gaps"
      },
      "options": [
        {
          "id": "grown-in-place",
          "name": "The sixteen written again with the new Tabs and the Context, no key they hold changed, and read through in the preview before they are committed",
          "verdict": "accepted",
          "why": "One committed document per board holds both languages, and the Kotlin code is written to what these documents give.",
          "source": "`../architecture.md` §8.1, §11; `../10-js-plan-board-core/consequences.md` §4",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "tests",
      "group": "Tests",
      "name": "The tests of the new displays",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/test/`",
      "gap": {
        "kind": "missing",
        "summary": "The tests hold the board to two Tabs. Nothing tests the remaining displays, what they read of the data, or how long the larger boards take to make with them.",
        "evidence": [
          "`dashboards-js/test/component/boards/plan-board/kind.test.js:35` at 2b0dec3 — the smallest board's Tabs are `Design` and `Timeline`",
          "`../10-js-plan-board-core/consequences.md` §7 — what a kind gives for faulty data is held by its component tests and by its case that damages the data at every place",
          "`../architecture.md` §3, A7 — making the largest board again is to take well under the seconds between two events of a run"
        ],
        "source": "`../10-js-plan-board-core/consequences.md` §7; `../architecture.md` §3",
        "link": "../10-js-plan-board-core/consequences.md#7-known-gaps"
      },
      "options": [
        {
          "id": "equal-expected",
          "name": "Each fixture board's data made into its document and held equal to the expected one, with component tests of each display and of what is read",
          "verdict": "accepted",
          "why": "The committed document holds both languages; the component tests hold what no fixture board shows.",
          "source": "`../architecture.md` §6.1, §11; `../10-js-plan-board-core/consequences.md` §7",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "asBuilt": {
        "state": "pending"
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
        "summary": "The documents say that the issue board's other Tabs are planned. The README names `Design` and `Timeline` as the two that are built, and its example prints these two.",
        "evidence": [
          "`README.md:27`, `:179` and `:189` at 2b0dec3 — the two Tabs in the table of modules, the others planned, and the example's output",
          "`CHANGELOG.md:59` at 2b0dec3 — \"Its other Tabs are planned.\""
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
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "source-tab",
      "group": "Left for later",
      "name": "The Source Tab",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "The Source Tab is the one Tab of the HTML board that the package still lacks after this unit. It shows the board's data file as text and, on an issue's board, its plan's documents as markup.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-27, `:4031` — `renderSource`",
          "`../architecture.md` §8.1 — the scripts behind the plan's views produce markup, which no element can hold; their form as elements is F7",
          "`../architecture.md` §11, F7 — the same Tab of the two work boards is left out too"
        ],
        "source": "`../architecture.md` §4, §8.1, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "left-to-html-board",
          "name": "The Source Tab left to the HTML board, its form as elements to the follow-up F7",
          "verdict": "accepted",
          "why": "The applications do without it at first, and the HTML board keeps it.",
          "source": "`../architecture.md` §4, §11",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "source-as-elements-now",
          "name": "The Source Tab as elements in this unit",
          "verdict": "declined",
          "why": "What it shows of a plan is markup, and its form as elements is still to be settled for every board at once.",
          "source": "`../architecture.md` §8.1, §11; `../10-js-plan-board-core/consequences.md` §6",
          "link": "../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves",
          "wins": "Once the Tab's form as elements is settled (F7)."
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "kotlin-code",
      "group": "Left for later",
      "name": "The same Tabs in Kotlin",
      "system": "dashboards",
      "where": "`dashboards-core/`",
      "gap": {
        "kind": "missing",
        "summary": "The Kotlin library does not exist yet, so no Kotlin code makes these Tabs. They are #21's, written to the expected documents as this unit leaves them.",
        "evidence": [
          "`../architecture.md` §11, unit 18 — what unit 8 covers, equal to its expected documents on both targets",
          "`../architecture.md` §3, A20 — that what one kind counts, orders, rounds and words comes out the same in both languages is still to be shown"
        ],
        "source": "`../architecture.md` §3, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "kotlin-later",
          "name": "The Kotlin code left to #21",
          "verdict": "accepted",
          "why": "The JavaScript code is written first, from the template; the Kotlin code is then written to what it gives.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "logic-once-in-js",
          "name": "Each board's logic once, in JavaScript, the Kotlin applications drawing what its tooling writes",
          "verdict": "declined",
          "why": "It does not fit Kotlin modules that hold and need no JavaScript.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If one home for every rule of a board mattered more than Kotlin applications that stand alone."
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "html-board",
      "group": "Left for later",
      "name": "The HTML board's own renderer",
      "system": "dashboards-js-board-definitions",
      "gap": {
        "kind": "debt",
        "summary": "The HTML boards keep drawing from their template. With this unit every Tab but Source is written in the template and in this package, and nothing mechanical holds the two together.",
        "evidence": [
          "`../architecture.md` §8.1 — the template stays as it is until F3 and F4",
          "`../architecture.md` §12 — the template and the kinds' code are kept in step by a clause of the skill's rules and by nothing mechanical",
          "`../10-js-plan-board-core/consequences.md` §7 — a word changes in the template, and the HTML board and the document name one thing differently"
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
          "source": "`../architecture.md` §4, §8.1",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        },
        {
          "id": "template-draws-now",
          "name": "The HTML board drawn from this package's documents in this unit",
          "verdict": "declined",
          "why": "The design changes nothing of the skill in this work. The skill takes the package in its follow-ups, after the module's first release.",
          "source": "`../architecture.md` §4, §8.1, §11",
          "link": "../architecture.md#11-decomposition",
          "wins": "Once the data rules and the templates stand in this repository (F2, F3), as F4 has it."
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    }
  ],
  "impact": null,
  "tests": null,
  "roadmap": {
    "issue": 1,
    "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
    "asOf": "2026-12-27",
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
  "followUps": [],
  "documents": [
    {
      "label": "Issue #11",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/11",
      "note": "the unit's scope"
    },
    {
      "label": "Systems design",
      "path": "../architecture.md#11-decomposition",
      "note": "section 11, unit 8, with sections 6, 8.1, 9, 10 and 12"
    },
    {
      "label": "Consequences of #10",
      "path": "../10-js-plan-board-core/consequences.md#4-sibling-units",
      "note": "what the board itself leaves this unit: section 4's entry, with sections 6 and 7"
    },
    {
      "label": "Plan of #10",
      "path": "../10-js-plan-board-core/plan.md#interfaces-with-sibling-units",
      "note": "what it gives this unit, and the fields it reads past"
    }
  ],
  "notes": {
    "columns": "The Gap and Considered columns come from the systems design of #1 and from what the landing of #10 leaves this unit, written at the start of this unit's run; this unit's own plan adds to them."
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html",
    "5": "../5-contract/dashboard.html",
    "6": "../6-js-elements/dashboard.html",
    "7": "../7-js-preview/dashboard.html",
    "8": "../8-js-work-board/dashboard.html",
    "9": "../9-js-org-work-board/dashboard.html",
    "10": "../10-js-plan-board-core/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "dashboards-js-board-definitions": "../../../dashboards/dashboards-js-board-definitions/index.html",
      "dashboards": "../../../dashboards/index.html"
    }
  }
}
);
