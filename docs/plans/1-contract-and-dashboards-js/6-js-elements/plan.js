/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 6,
  "slug": "6-js-elements",
  "folder": "docs/plans/1-contract-and-dashboards-js/6-js-elements",
  "kind": "issue",
  "title": "Elements and the board-kind registry, in JavaScript",
  "issueTitle": "Elements and the board-kind registry, in JavaScript",
  "function": "Elements builds a board's elements as a tree of plain immutable values, one constructor per element kind, and checks a tree or a `board-elements/1` document against the contract, returning a list of problems. Board kinds is the registry that names each kind of board and its data documents, and tells a data document's kind by the schema it names. This unit builds both in `dashboards-js`, with no kind registered, and tests them on the contract's documents. It is unit 3 of #1 and lands after #5.",
  "status": "planned",
  "sized": "2026-12-20T23:06:42Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "405e6ac7a551a2d695305948a09c62cb4cbef61b",
    "date": "2026-12-20"
  },
  "asBuilt": null,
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
    "step": "interview",
    "since": "2026-12-20T23:06:42Z",
    "updated": "2026-12-20T23:06:42Z",
    "detail": "Sized; the interview starts.",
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
    "interview": [],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "sized",
      "at": "2026-12-20T23:06:42Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-20T23:06:42Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ]
    },
    "next": null,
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
      "label": "Gap from the design",
      "date": "2026-12-20",
      "ref": "../architecture.md#62-module-1-dashboards-js",
      "note": "unit 3's gaps, from the design's module 1 and its decomposition, and what the contract's landing leaves this unit"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-20",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "the design's choices for Elements and Board kinds and the alternatives it weighed"
    }
  ],
  "trail": [
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Sized; the interview starts"
    }
  ],
  "rows": [
    {
      "id": "constructors",
      "group": "Elements",
      "name": "One constructor per element kind",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing builds a board's elements as a tree. `dashboards-js` holds no source yet, and the boards' templates build their markup straight from the data in inline script.",
        "evidence": [
          "`README.md:12` at 405e6ac — `dashboards-js` \"holds no source yet\"",
          "`../architecture.md` §2.1 — the renderer inline in each of the five templates",
          "`../architecture.md` §7 — the code of each kind of board calls the element constructors, the contract at that seam"
        ],
        "source": "`../architecture.md` §6.2",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "constructor-per-kind",
          "name": "One constructor per element kind, each returning a plain immutable value: plain JavaScript in ES modules, its types written by hand as JSDoc and checked in continuous integration, with no dependency at run time, reading no file and no clock",
          "verdict": "accepted",
          "why": "The code needs nothing at run time and can later run in a board's own script; each language writes its types of the contract's documents by hand and is held to the same schemas and documents.",
          "source": "`../architecture.md` §6.1, §6.2",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "kotlin-to-js",
          "name": "One Kotlin source, compiled to JavaScript for the HTML boards",
          "verdict": "declined",
          "why": "It needs a Kotlin/JS target, puts a Kotlin build in front of scripts that run today with Node alone, and puts the Kotlin runtime into boards that must stay self-contained.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the JavaScript module were to be retired."
        },
        {
          "id": "generated-types",
          "name": "The types generated from the schema, or the schema from the types",
          "verdict": "declined",
          "why": "It removes one way to drift but adds a generator to the build; the closed vocabulary keeps the contract small enough to write twice and hold to its documents.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "Once the contract is no longer small enough to write twice."
        },
        {
          "id": "trees-on-disk",
          "name": "Trees of elements made once and kept on disk, between what reads the data and what draws",
          "verdict": "declined",
          "why": "Each application makes its trees in process, and a writer on disk would bring a lock, a cache to keep fresh and paths to keep short.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If making a tree were slow (A7), or if a program that cannot run the code that makes a tree had to draw boards."
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "writer-form",
      "group": "Elements",
      "name": "What a tree is written as",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "missing",
        "summary": "No code writes a `board-elements/1` document. The contract states the writer's form, and only its hand-written documents keep it.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — what a writer does is held by the writers' own tests, this unit's first among them",
          "`contract/README.md` at 405e6ac, \"The rule for versions\" — a writer puts `kind` first and leaves out every field at its default"
        ],
        "source": "`../5-contract/consequences.md` §7",
        "link": "../5-contract/consequences.md#7-known-gaps"
      },
      "options": [
        {
          "id": "writers-form",
          "name": "The writer's form: `kind` first in every element, mark, action and placement, every field at its default left out and never written as `null`, stamps to the whole second, and a key on every element that stays the same while the element does",
          "verdict": "accepted",
          "why": "A document written twice from the same data comes out alike, and a key that stays the same keeps what is open on a board open across a rewrite.",
          "source": "`../architecture.md` §6.1; `contract/README.md`",
          "link": "../architecture.md#61-the-contract-contract"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "validation",
      "group": "Elements",
      "name": "The check of a tree against the contract",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "missing",
        "summary": "No reader of `board-elements/1` exists. The contract's tests hold its schemas and documents, and no code that refuses an invalid document for its rule at its place.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — until #6 and the Kotlin reader land, no reader exists to fail",
          "`contract/README.md` at 405e6ac, \"The rules beyond the schemas\" — eight rules for `board-elements/1` that JSON Schema cannot state",
          "`CONTRIBUTING.md:42-43` at 405e6ac — code under `src/` imports no package"
        ],
        "source": "`../architecture.md` §6.2",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "problems-list",
          "name": "A check of a tree or a document that returns a list of problems, in the module's own code and importing no package: every requirement the schema states of what the reader knows, and the eight rules beyond the schema by id, each problem naming its rule or schema keyword and its place as a JSON Pointer, the places of a repeated key taken in the order of keys",
          "verdict": "accepted",
          "why": "Both languages' readers apply the same rules and refuse alike, so the JavaScript and the Kotlin reader are held to the same invalid documents, each refused for its rule at its place.",
          "source": "`../architecture.md` §6.2; `../5-contract/consequences.md` §4",
          "link": "../architecture.md#62-module-1-dashboards-js"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "reading-newer",
      "group": "Elements",
      "name": "The rule for versions, as a reader",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing reads a document by the rule for versions. A reader that refused a newer document, or accepted an invalid one, would pass every test the contract has today.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — each newer document accepted and each invalid one refused, held by the readers' own tests",
          "`contract/fixtures/board-elements/newer.json` at 405e6ac — eleven newer documents, recorded by the place the schema refuses",
          "`../architecture.md` §12 — the contract is shaped before any renderer draws it, and may change under the same major while it is Experimental"
        ],
        "source": "`../architecture.md` §6.1",
        "link": "../architecture.md#61-the-contract-contract"
      },
      "options": [
        {
          "id": "reader-rule",
          "name": "Its major accepted and any other refused whole; a field, mark, action or placement it does not know ignored, and `at` and `size` on a child of a Group whose placement it does not know; the default for a tone, a text role or a state it does not know; an element of a kind it does not know read for its kind and its key alone, and of every element only the fields its kind takes",
          "verdict": "accepted",
          "why": "The contract grows by optional fields and new kinds that an older reader still draws, so each newer document is accepted, `unknown-kind.json`, whose Gauge holds an action, a mark and children, among them, and each invalid one is refused for its rule at its place.",
          "source": "`../architecture.md` §6.1, §9; `../5-contract/consequences.md` §4",
          "link": "../5-contract/consequences.md#4-sibling-units"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "stamps",
      "group": "Elements",
      "name": "A stamp that names no instant",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "risk",
        "summary": "A stamp can meet the contract's pattern and name no instant as written. JavaScript's `Date` and `java.time` read such a stamp differently, so one document could read as two times.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — `2026-02-30T14:07:00Z`, `2026-12-20T24:00:00Z` and `2026-12-31T23:59:60Z`, held by the readers' own tests",
          "`../architecture.md` §12 — two languages must arrive at the same values"
        ],
        "source": "`../5-contract/consequences.md` §7",
        "link": "../5-contract/consequences.md#7-known-gaps"
      },
      "options": [
        {
          "id": "one-reading",
          "name": "One reading of such a stamp, the same in JavaScript and in Kotlin, each of the three treated alike",
          "verdict": "accepted",
          "why": "Without it one document reads as a time in one language and as invalid in the other.",
          "source": "`../5-contract/consequences.md` §4, §7",
          "link": "../5-contract/consequences.md#4-sibling-units"
        }
      ],
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "kind-registry",
      "group": "Board kinds",
      "name": "The registry of board kinds",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/kinds/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing names a kind of board apart from the code that draws it. The kinds the data and the scripts tell apart are read only by the templates' inline scripts and the skill's Node scripts.",
        "evidence": [
          "`../architecture.md` §2.1 — `boards.md:34-38`: the kinds `plan-board`, `work-board` and `org-work-board`",
          "`contract/schema/board-index/1.schema.json:90-92` at 405e6ac — the same three kinds, in the index's schema"
        ],
        "source": "`../architecture.md` §2.1",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "open-registry",
          "name": "A registry a kind is added to: the kind's id, its data documents and the code that makes its tree; the ids `boards.md`'s; an open interface with the kinds this repository ships as its default implementations, Experimental",
          "verdict": "accepted",
          "why": "A new kind of board is new code in each language, never a change to the tree, and no kind outside this repository is built on the registry yet.",
          "source": "`../architecture.md` §6.2, §9",
          "link": "../architecture.md#9-extension-and-stability"
        },
        {
          "id": "declarative-language",
          "name": "A declarative language in which each kind of board is stated once, read by a small interpreter in each language",
          "verdict": "declined",
          "why": "The boards' displays (issue trees, timelines, Orbits, graphs of what waits on what) are too particular for a language that stays small.",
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
      "id": "document-kind",
      "group": "Board kinds",
      "name": "A data document's kind",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/kinds/`",
      "gap": {
        "kind": "missing",
        "summary": "No code tells which kind of board a data document belongs to. The data names its form, and only the scripts that write and draw it read that name.",
        "evidence": [
          "`../architecture.md` §2.1 — the boards' data names its form: `plan-board/1`, `work-board/1`, `org-work-board/2`",
          "`../5-contract/consequences.md` §4 — the Kotlin reader takes a data document's kind by the schema it names as well"
        ],
        "source": "`../architecture.md` §6.2",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "by-schema-name",
          "name": "A data document's kind read from the schema it names",
          "verdict": "accepted",
          "why": "The data already names its form, so a board's kind is known without reading the rest of the data or the code that draws it.",
          "source": "`../architecture.md` §6.2",
          "link": "../architecture.md#62-module-1-dashboards-js"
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
      "id": "unkeyed-unknown-kind",
      "group": "Fixtures",
      "name": "Documents for an unknown kind with no usable key",
      "system": "contract",
      "where": "`contract/fixtures/board-elements/`",
      "gap": {
        "kind": "missing",
        "summary": "No document shows how a reader takes an element of a kind it does not know that has no usable key. That is an element with no key, a key that is no string or holds white space, or one standing in the top level's `tabs` or `legends`; the contract's README says it only in words.",
        "evidence": [
          "`../5-contract/consequences.md` §6 — the follow-up, left to this unit as the documents' first reader",
          "`../5-contract/consequences.md` §7 — the tests' helper reads an entry with a kind and no key two ways"
        ],
        "source": "`../5-contract/consequences.md` §6",
        "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
      },
      "options": [
        {
          "id": "documents-for-each",
          "name": "A document for each case, recorded as invalid by the keyword and the place the schema refuses it at, or as newer as the rule for versions then says, and one reading in the tests' helper of an entry with a kind and no key; the Kotlin reader held to the same documents",
          "verdict": "accepted",
          "why": "The rule for versions is then stated for these cases, and both languages are held to one reading of them.",
          "source": "`../5-contract/consequences.md` §6",
          "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
        }
      ],
      "asBuilt": {
        "state": "pending"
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
        "summary": "No test reads the contract's documents as a reader does. The contract's tests hold its own files, and the edges of the rules that no document shows are held by no reader.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — a reader that skips a requirement no invalid document shows passes every test there",
          "`../5-contract/consequences.md` §7 — the edges of the rules beyond the schemas that no document shows",
          "`dashboards-js/test/component/.gitkeep` at 405e6ac — the component set holds no test"
        ],
        "source": "`../architecture.md` §11, unit 3",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "on-the-documents",
          "name": "Tests of both systems over the documents under `contract/fixtures/board-elements/`: each valid and each newer one accepted, each invalid one refused for its rule or keyword at its place; a test importing Node's own modules, the package's files and, of what `npm ci` installs, Ajv alone, at the path of its module below `src/`",
          "verdict": "accepted",
          "why": "Every element kind is read before the code of any kind of board uses it, and the JavaScript and the Kotlin readers are held to the same documents.",
          "source": "`../architecture.md` §11; `../5-contract/consequences.md` §4",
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
        "summary": "The README says `dashboards-js` holds no source yet. The CHANGELOG's Unreleased section has no entry for Elements or Board kinds.",
        "evidence": [
          "`README.md:12` at 405e6ac — \"holds no source yet\"",
          "`README.md:26` at 405e6ac — module 1 \"an empty package\"",
          "`CHANGELOG.md:10-12` at 405e6ac — the Unreleased section's Added list"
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
      "asBuilt": {
        "state": "pending"
      }
    },
    {
      "id": "no-kind-registered",
      "group": "Left for later",
      "name": "The kinds' own code",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/`",
      "gap": {
        "kind": "missing",
        "summary": "No kind of board has code that turns its data into its elements. Each comes with a unit of its own, after this one.",
        "evidence": [
          "`../architecture.md` §11 — units 5, 6 and 7 (#8, #9 and #10), each registering its kind",
          "`../architecture.md` §11, unit 3 — \"with no kind registered\""
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "registry-alone",
          "name": "The registry with no kind registered: the repository work board's kind by #8, the org work board's by #9, the issue and tracking boards' by #10",
          "verdict": "accepted",
          "why": "Each kind is registered by the unit that writes its code, with its fixture board and its expected document, so this unit lands with the registry's interface alone.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "no-kinds-in-js",
          "name": "Module 1 with no kind's code at all, for the time being or for good",
          "verdict": "declined",
          "why": "Module 1 would show no real board, nothing of a board's logic could be built until the build framework is ready, and the Kotlin code would have nothing exact to be equal to.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the HTML boards were never to draw from the tree and the Kotlin modules did not have to wait for the build framework."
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
      "label": "Issue #6",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/6",
      "note": "the unit's scope"
    },
    {
      "label": "Systems design",
      "path": "../architecture.md",
      "note": "section 11, unit 3, with sections 6.2, 7 and 9"
    },
    {
      "label": "Consequences of #5",
      "path": "../5-contract/consequences.md",
      "note": "what the contract leaves for this unit: section 4's entry and section 6's follow-up"
    },
    {
      "label": "The contract's README",
      "path": "../../../../contract/README.md",
      "note": "the rule for versions and the rules beyond the schemas this unit's reader applies"
    }
  ],
  "notes": {
    "columns": "The Gap and Considered columns come from the systems design of #1 and from what the contract's landing leaves this unit, written at the start of this unit's run; this unit's own plan adds to them."
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html",
    "5": "../5-contract/dashboard.html"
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
