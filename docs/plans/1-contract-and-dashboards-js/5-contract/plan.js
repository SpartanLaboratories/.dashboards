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
  "status": "planned",
  "sized": "2026-12-20T14:12:14Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "0b137e82b51ca0d702c95865bc3556a45ab3e7c7",
    "date": "2026-12-20"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "contract",
      "name": "the contract",
      "slot": 2,
      "top": "the contract",
      "status": "planned",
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
    "since": "2026-12-20T14:39:01Z",
    "updated": "2026-12-20T14:39:01Z",
    "detail": "The design was checked again against the repository and holds. Two choices of intent are open before the plan is written.",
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
        "asked": "2026-12-20T14:39:01Z"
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
        "asked": "2026-12-20T14:39:01Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "halted",
      "at": "2026-12-20T14:39:01Z"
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
              "asked": "2026-12-20T14:39:01Z"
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
              "asked": "2026-12-20T14:39:01Z"
            }
          ],
          "held": true
        }
      ]
    },
    "next": null,
    "qa": [],
    "qaMax": 3,
    "waitingOn": "Two choices on how the contract is built: how its schemas and fixtures are checked, and how its documents name what the vocabulary file does not hold yet.",
    "resume": "interview",
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-20T14:39:01Z",
        "ended": null,
        "by": "halted"
      }
    ]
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
        }
      ],
      "asBuilt": {
        "state": "pending"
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
      "asBuilt": {
        "state": "pending"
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
        }
      ],
      "asBuilt": {
        "state": "pending"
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
        }
      ],
      "asBuilt": {
        "state": "pending"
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
        }
      ],
      "asBuilt": {
        "state": "pending"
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
        }
      ],
      "asBuilt": {
        "state": "pending"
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
      "asBuilt": {
        "state": "pending"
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
  "followUps": [],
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
      "note": "what the repository's foundation leaves for this unit"
    }
  ],
  "notes": {
    "columns": "The Gap and Considered columns come from the systems design of #1, written at the start of this unit's run; this unit's own plan adds to them."
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html"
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
