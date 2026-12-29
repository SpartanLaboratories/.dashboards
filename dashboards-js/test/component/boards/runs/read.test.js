// Holds src/boards/runs/read.js: a board's data read into its model, what is left out of it, and every problem of
// data at fault, in the order of the document.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readWorkBoard } from "../../../../src/boards/runs/read.js";

const REPO = "example-owner/.example";

/**
 * The outcome of a document of a board's schema and repository with more fields.
 * @param {object} fields
 */
const outcomeOf = (fields) => readWorkBoard({ schema: "work-board/1", repo: REPO, ...fields });

/**
 * The model of a document that has no problem.
 * @param {object} fields
 */
function modelOf(fields) {
  const outcome = outcomeOf(fields);
  assert.ok(outcome.success, JSON.stringify(outcome));
  return outcome.value;
}

/**
 * The problems of a document, each as "rule at place".
 * @param {unknown} document
 * @returns {readonly string[]}
 */
function faultsOf(document) {
  const outcome = readWorkBoard(document);
  assert.ok(!outcome.success);
  return outcome.problems.map((problem) => ("rule" in problem ? `${problem.rule} at ${problem.at}` : "schema"));
}

/** @param {object} fields */
const faults = (fields) => faultsOf({ schema: "work-board/1", repo: REPO, ...fields });

/** @param {unknown} value @returns {boolean} */
const isDeepFrozen = (value) =>
  typeof value !== "object" || value === null || (Object.isFrozen(value) && Object.values(value).every(isDeepFrozen));

const DOCUMENT = {
  $comment: "not read",
  schema: "work-board/1",
  repo: REPO,
  generated: "2027-03-12T10:30:00.5+02:00",
  asOf: "2027-03-12",
  tree: { ref: "main", sha: "0a1b2c3", more: 1 },
  live: { worktrees: 2 },
  links: { repoBoard: "a.html", repoPage: "b.html", readme: "README.md" },
  systems: [{ slug: "a b", name: "A", top: "B", slot: 3, status: "built", page: 5 }],
  groups: [
    { key: "10", issue: 10, title: "Ten" },
    { key: "other", board: 7 },
  ],
  rows: [
    {
      issue: 11,
      title: "Eleven",
      parent: 10,
      status: "building",
      state: "OPEN",
      created: "2027-01-02 and more",
      spans: "repositories",
      waitsOn: [
        {
          issue: 5,
          repo: "o/lib",
          state: "CLOSED",
          stateReason: "COMPLETED",
          build: "clear",
          locality: "external-o",
          via: "#4",
          why: "because",
        },
        { issue: 6, repo: REPO, locality: null },
        { issue: 7 },
      ],
      blocks: [{ issue: 12, repo: "o/lib", state: "OPEN", stateReason: "x", hold: "blocks", closedAt: 1 }],
      board: "11/dashboard.html",
      folder: "11-a",
      branch: "feat/11",
      system: "a b",
      systemName: "A",
      systemArchived: true,
      step: "qa",
      detail: "At work.",
      tracker: { branch: 1, pr: { number: 4, state: "OPEN" } },
      qa: [
        { pass: 1, verdict: "v", route: "r", inPlace: "fixed", findings: { x: 1, code: 2 }, severity: { minor: 0 } },
      ],
      qaMax: 3,
      fixOf: 9,
      closed: true,
      landed: { pr: 5, version: "1.0", date: "soon", into: "main", merge: 1 },
      reconciliation: { state: "partial", landed: 1, total: 2 },
      active: true,
      chain: {
        total: 3,
        landed: 1,
        dropped: 1,
        deferred: 2,
        left: 4,
        planned: true,
        done: true,
        closed: true,
        current: [{ issue: 12, repo: REPO, slug: "s", step: "qa", route: "r" }, { slug: "t" }],
        next: { slug: "n", blockedBy: [{ issue: 1 }, { unit: 2, slug: "u" }] },
        units: [{ n: 1, issue: 12, name: "Twelve", state: "done" }, { n: 0 }],
      },
      blockedBy: [{ issue: 12, repo: "o/lib" }],
      group: "10",
      order: 2,
      run: {
        visits: [
          {
            step: "plan",
            label: "Plan",
            family: "planning",
            shade: 0,
            from: "1970-01-01T00:01Z",
            to: "1970-01-01T00:02Z",
          },
        ],
        untimed: 1,
        rows: 4,
        asBuilt: { zeta: 1, amended: 2 },
        qa: [{ pass: 2 }],
        merged: "2027-01-03T00:00:00Z",
      },
    },
  ],
  roadmap: [
    {
      issue: 10,
      title: "Ten",
      state: "OPEN",
      stateReason: "r",
      spans: "repositories",
      items: [
        { issue: 5, repo: "o/lib", title: "Five", state: "OPEN", stateReason: "r" },
        { issue: 6, repo: REPO },
      ],
    },
  ],
  unscheduled: [{ issue: 40, title: "Forty", labels: ["bug"], system: "a b" }],
};

// The model of DOCUMENT. Of a moment, seconds is its stamp in whole seconds from 1970, and day the number of the day
// its string is written with, counted from 1 Jan 1970: 20820 is 2 Jan 2027, 20821 the day after and 20889 is
// 12 Mar 2027.
const MODEL = {
  repo: REPO,
  generated: { written: "2027-03-12T10:30:00.5+02:00", stamp: "2027-03-12T08:30:00Z", seconds: 1804840200, day: 20889 },
  asOf: { written: "2027-03-12", day: 20889 },
  tree: { ref: "main", sha: "0a1b2c3" },
  live: { worktrees: 2 },
  links: { repoBoard: "a.html", readme: "README.md" },
  systems: [{ slug: "a b", name: "A", top: "B", slot: 3, status: "built" }],
  groups: [{ key: "10", issue: 10, title: "Ten" }, { key: "other" }],
  rows: [
    {
      issue: 11,
      title: "Eleven",
      parent: 10,
      status: "building",
      state: "OPEN",
      created: { written: "2027-01-02 and more", day: 20820 },
      spans: true,
      waitsOn: [
        {
          issue: 5,
          repo: "o/lib",
          state: "CLOSED",
          stateReason: "COMPLETED",
          build: "clear",
          locality: "external-o",
          via: "#4",
          why: "because",
        },
        { issue: 6, locality: null },
        { issue: 7 },
      ],
      blocks: [{ issue: 12, repo: "o/lib", state: "OPEN", stateReason: "x", hold: "blocks" }],
      board: "11/dashboard.html",
      folder: "11-a",
      branch: "feat/11",
      system: "a b",
      systemName: "A",
      systemArchived: true,
      step: "qa",
      detail: "At work.",
      tracker: { pr: { number: 4, state: "OPEN" } },
      qa: [
        {
          pass: 1,
          verdict: "v",
          route: "r",
          inPlace: "fixed",
          findings: [
            ["code", 2],
            ["x", 1],
          ],
          severity: [["minor", 0]],
        },
      ],
      qaMax: 3,
      fixOf: 9,
      closed: true,
      landed: { pr: 5, version: "1.0", date: { written: "soon" }, into: "main" },
      reconciliation: { state: "partial", landed: 1, total: 2 },
      active: true,
      chain: {
        total: 3,
        landed: 1,
        dropped: 1,
        deferred: 2,
        left: 4,
        planned: true,
        done: true,
        closed: true,
        current: [
          { issue: 12, slug: "s", step: "qa", route: "r", blockedBy: [] },
          { slug: "t", blockedBy: [] },
        ],
        next: { slug: "n", blockedBy: [{ issue: 1 }, { unit: 2, slug: "u" }] },
        units: [
          { n: 1, issue: 12, name: "Twelve", state: "done", blockedBy: [] },
          { n: 0, blockedBy: [] },
        ],
      },
      blockedBy: [{ issue: 12, repo: "o/lib" }],
      group: "10",
      order: 2,
      run: {
        visits: [{ step: "plan", label: "Plan", family: "planning", shade: 0, from: 60, to: 120 }],
        untimed: 1,
        rows: 4,
        asBuilt: [
          ["amended", 2],
          ["zeta", 1],
        ],
        qa: [{ pass: 2, findings: [], severity: [] }],
        merged: { written: "2027-01-03T00:00:00Z", stamp: "2027-01-03T00:00:00Z", seconds: 1798934400, day: 20821 },
      },
    },
  ],
  roadmap: [
    {
      issue: 10,
      title: "Ten",
      state: "OPEN",
      stateReason: "r",
      spans: true,
      items: [{ issue: 5, repo: "o/lib", title: "Five", state: "OPEN", stateReason: "r" }, { issue: 6 }],
    },
  ],
  unscheduled: [{ issue: 40, title: "Forty", labels: ["bug"], system: "a b" }],
};

//region Every field
const FROM = "2027-01-02T00:00:00Z";

/** @returns {object} a document that holds every list and object the reader reads, each list with one entry */
const everyPlace = () => ({
  schema: "work-board/1",
  repo: REPO,
  tree: {},
  live: {},
  links: {},
  systems: [{ slug: "a" }],
  groups: [{ key: "a" }],
  rows: [
    {
      issue: 1,
      waitsOn: [{ issue: 2 }],
      blocks: [{ issue: 2 }],
      tracker: { pr: {} },
      qa: [{ pass: 1, findings: { code: 0 }, severity: { minor: 0 } }],
      landed: {},
      reconciliation: {},
      chain: {
        current: [{ issue: 2, blockedBy: [{ issue: 3 }] }],
        next: { issue: 2, blockedBy: [{ issue: 3 }] },
        units: [{ issue: 2, blockedBy: [{ issue: 3 }] }],
      },
      blockedBy: [{ issue: 2 }],
      run: {
        visits: [{ step: "a", from: FROM, to: FROM }],
        asBuilt: { amended: 0 },
        qa: [{ pass: 1, findings: { code: 0 }, severity: { minor: 0 } }],
      },
    },
  ],
  roadmap: [{ issue: 3, items: [{ issue: 4 }] }],
  unscheduled: [{ issue: 5, labels: ["a"] }],
});

/**
 * Sets one value of a document.
 * @param {object} document
 * @param {string} place  a JSON Pointer
 * @param {unknown} value
 */
function setValue(document, place, value) {
  const steps = place.split("/").slice(1);
  let holder = /** @type {Record<string, unknown>} */ (document);
  for (const step of steps.slice(0, -1)) {
    holder = /** @type {Record<string, unknown>} */ (holder[step]);
  }
  holder[steps.at(-1) ?? ""] = value;
}

/**
 * The document that holds every place, with the value set at one of them.
 * @param {string} place  a JSON Pointer
 * @param {unknown} value
 * @returns {object}
 */
function withValue(place, value) {
  const document = everyPlace();
  setValue(document, place, value);
  return document;
}

/**
 * The places of some fields of one object.
 * @param {string} holder  the object's place
 * @param {string} names  the fields' names, a space between each two
 * @returns {readonly string[]}
 */
const under = (holder, names) => names.split(" ").map((name) => `${holder}/${name}`);

const ROW = "/rows/0";
const REVIEWS = [`${ROW}/qa/0`, `${ROW}/run/qa/0`];
const UNITS = [`${ROW}/chain/current/0`, `${ROW}/chain/next`, `${ROW}/chain/units/0`];
const BLOCKERS = [`${ROW}/blockedBy/0`, ...UNITS.map((unit) => `${unit}/blockedBy/0`)];

// The place of every field the reader reads, by the form it takes.
const REPOSITORIES = [
  ...[...BLOCKERS, ...UNITS, `${ROW}/waitsOn/0`, `${ROW}/blocks/0`].map((holder) => `${holder}/repo`),
  "/roadmap/0/items/0/repo",
];
const NAMES = ["/groups/0/key", `${ROW}/run/visits/0/step`, ...[...BLOCKERS, ...UNITS].map((at) => `${at}/slug`)];
const STAMPS = under(`${ROW}/run/visits/0`, "from to");
const TEXTS = [
  ...["/generated", "/asOf"],
  ...under("/tree", "ref sha"),
  ...under("/links", "repoBoard repoPage readme"),
  ...under("/systems/0", "slug name top status"),
  "/groups/0/title",
  ...under(ROW, "title status state created spans board folder branch system systemName step detail group"),
  ...under(`${ROW}/waitsOn/0`, "state stateReason build locality via why"),
  ...under(`${ROW}/blocks/0`, "state stateReason hold"),
  `${ROW}/tracker/pr/state`,
  ...REVIEWS.flatMap((review) => under(review, "verdict route inPlace")),
  ...under(`${ROW}/landed`, "version date into"),
  `${ROW}/reconciliation/state`,
  ...UNITS.flatMap((unit) => under(unit, "name state step route")),
  ...under(`${ROW}/run/visits/0`, "label family"),
  `${ROW}/run/merged`,
  ...under("/roadmap/0", "title state stateReason spans"),
  ...under("/roadmap/0/items/0", "title state stateReason"),
  ...under("/unscheduled/0", "title system labels/0"),
];
const FLAGS = [...under(ROW, "systemArchived closed active"), ...under(`${ROW}/chain`, "planned done closed")];
// The whole numbers of 1 or more, then those of 0 or more.
const NUMBERS = [
  ...["/groups/0/issue", "/roadmap/0/issue", "/roadmap/0/items/0/issue", "/unscheduled/0/issue"],
  ...under(ROW, "issue parent fixOf waitsOn/0/issue blocks/0/issue tracker/pr/number landed/pr"),
  ...REVIEWS.map((review) => `${review}/pass`),
  ...[...BLOCKERS, ...UNITS].map((holder) => `${holder}/issue`),
];
const COUNTS = [
  ...["/live/worktrees", "/systems/0/slot"],
  ...under(ROW, "qaMax order reconciliation/landed reconciliation/total"),
  ...REVIEWS.flatMap((review) => under(review, "findings/code severity/minor")),
  ...BLOCKERS.map((blocker) => `${blocker}/unit`),
  ...UNITS.map((unit) => `${unit}/n`),
  ...under(`${ROW}/chain`, "total landed dropped deferred left"),
  ...under(`${ROW}/run`, "untimed rows visits/0/shade asBuilt/amended"),
];
const LISTS = [
  ...["/systems", "/groups", "/rows", "/roadmap", "/roadmap/0/items", "/unscheduled", "/unscheduled/0/labels"],
  ...under(ROW, "waitsOn blocks qa blockedBy chain/current chain/units run/visits run/qa"),
  ...UNITS.map((unit) => `${unit}/blockedBy`),
];
const OBJECTS = [
  ...["/tree", "/live", "/links", "/systems/0", "/groups/0", "/rows/0", "/roadmap/0", "/roadmap/0/items/0"],
  "/unscheduled/0",
  ...under(ROW, "waitsOn/0 blocks/0 tracker tracker/pr landed reconciliation chain run run/visits/0 run/asBuilt"),
  ...REVIEWS.flatMap((review) => [review, ...under(review, "findings severity")]),
  ...UNITS,
  ...BLOCKERS,
];
//endregion

describe("src/boards/runs/read.js", () => {
  it("gives a value of another type one problem at its place, in every field it reads", () => {
    assert.ok(readWorkBoard(everyPlace()).success);
    /** @type {readonly (readonly [readonly string[], readonly unknown[]])[]} */
    const forms = [
      [["/repo", ...REPOSITORIES, ...NAMES, ...STAMPS, ...TEXTS], [5, true, ["a"], {}]],
      [FLAGS, ["true", 1, [true], {}]],
      [[...NUMBERS, ...COUNTS], ["1", true, [1], {}]],
      [LISTS, ["a", 5, true, {}]],
      [OBJECTS, ["a", 5, true, []]],
    ];
    for (const [places, values] of forms) {
      for (const place of places) {
        for (const value of values) {
          assert.deepEqual(faultsOf(withValue(place, value)), [`field-type at ${place}`], JSON.stringify(value));
        }
      }
    }
  });

  it("holds every number, repository, name and stamp to its form", () => {
    /** @type {readonly (readonly [readonly string[], readonly unknown[]])[]} */
    const forms = [
      [NUMBERS, [0, -1, 1.5]],
      [COUNTS, [-1, 1.5]],
      [["/repo", ...REPOSITORIES], ["lib", "o/l b", "o/l\tb", "o/lib\n", "o\r/lib"]],
      [NAMES, ["a b", "a/b", "a#b", "a\tb", "a\nb", "a\rb", "a\n"]],
      [STAMPS, ["2027-01-02", "soon"]],
    ];
    for (const [places, values] of forms) {
      for (const place of places) {
        for (const value of values) {
          assert.deepEqual(faultsOf(withValue(place, value)), [`field-form at ${place}`], JSON.stringify(value));
        }
      }
    }
    for (const place of COUNTS) {
      assert.ok(readWorkBoard(withValue(place, 0)).success, `${place} may be 0`);
    }
  });

  it("reads white space in every value that is free text", () => {
    const document = everyPlace();
    for (const place of TEXTS) {
      setValue(document, place, "two words,\ta tab\nand a line");
    }
    const outcome = readWorkBoard(document);
    assert.ok(outcome.success, JSON.stringify(outcome));
  });

  it("leaves out every repository that is the board's own, and keeps another", () => {
    const without = readWorkBoard(everyPlace());
    for (const place of REPOSITORIES) {
      assert.deepEqual(readWorkBoard(withValue(place, REPO)), without, place);
      const other = readWorkBoard(withValue(place, "o/lib"));
      assert.ok(other.success, place);
      let held = /** @type {unknown} */ (other.value);
      for (const step of place.split("/").slice(1)) {
        held = /** @type {Record<string, unknown>} */ (held)[step];
      }
      assert.equal(held, "o/lib", place);
    }
  });

  it("finds no entry twice where what it is known by has another type", () => {
    const visit = { step: "a", from: FROM, to: FROM };
    /** @type {readonly (readonly [string, object, string])[]} */
    const lists = [
      ["/systems", { slug: 5 }, "slug"],
      ["/groups", { key: 5 }, "key"],
      ...["/rows", "/roadmap", "/roadmap/0/items", "/unscheduled", `${ROW}/waitsOn`, `${ROW}/blocks`].map(
        (list) => /** @type {const} */ ([list, { issue: "1" }, "issue"]),
      ),
      ...[`${ROW}/qa`, `${ROW}/run/qa`].map((list) => /** @type {const} */ ([list, { pass: "1" }, "pass"])),
      ...[`${ROW}/blockedBy`, ...UNITS.map((unit) => `${unit}/blockedBy`)].flatMap((list) => [
        /** @type {const} */ ([list, { issue: "1" }, "issue"]),
        /** @type {const} */ ([list, { unit: "1" }, "unit"]),
      ]),
      [`${ROW}/chain/current`, { issue: "1" }, "issue"],
      [`${ROW}/chain/current`, { slug: 5 }, "slug"],
      [`${ROW}/chain/units`, { issue: "1" }, "issue"],
      [`${ROW}/chain/units`, { n: "1" }, "n"],
      [`${ROW}/run/visits`, { ...visit, step: 5 }, "step"],
      [`${ROW}/run/visits`, { ...visit, from: 5 }, "from"],
    ];
    for (const [list, entry, name] of lists) {
      assert.deepEqual(
        faultsOf(withValue(list, [entry, entry])),
        [`field-type at ${list}/0/${name}`, `field-type at ${list}/1/${name}`],
        `${list}, by ${name}`,
      );
    }
  });

  it("reads a document with every field into its model, frozen, the document left as it was", () => {
    const before = JSON.stringify(DOCUMENT);
    const outcome = readWorkBoard(DOCUMENT);
    assert.deepEqual(outcome, { success: true, value: MODEL });
    assert.ok(isDeepFrozen(outcome));
    assert.equal(JSON.stringify(DOCUMENT), before);
  });

  it("reads a document of a schema and a repository alone, every list empty", () => {
    assert.deepEqual(modelOf({}), { repo: REPO, systems: [], groups: [], rows: [], roadmap: [], unscheduled: [] });
    assert.deepEqual(modelOf({ rows: [{ issue: 1, run: {} }], roadmap: [{ issue: 1 }], unscheduled: [{ issue: 1 }] }), {
      repo: REPO,
      systems: [],
      groups: [],
      rows: [
        {
          issue: 1,
          spans: false,
          waitsOn: [],
          blocks: [],
          systemArchived: false,
          qa: [],
          closed: false,
          active: false,
          blockedBy: [],
          run: { visits: [], untimed: 0, asBuilt: [], qa: [] },
        },
      ],
      roadmap: [{ issue: 1, spans: false, items: [] }],
      unscheduled: [{ issue: 1, labels: [] }],
    });
  });

  it("takes no other document", () => {
    for (const document of [null, undefined, 5, "work-board/1", [], {}, { schema: null }, { schema: " " }]) {
      assert.deepEqual(faultsOf(document), ["data-document at "]);
    }
    for (const schema of ["work-board/2", 5, {}]) {
      assert.deepEqual(faultsOf({ schema, rows: 5 }), ["data-document at /schema"]);
    }
  });

  it("holds a repository to its form", () => {
    assert.deepEqual(faultsOf({ schema: "work-board/1" }), ["field-required at "]);
    for (const repo of ["example", "a/b/c", "a/", "/b", "a b/c", "a/b#c"]) {
      assert.deepEqual(faults({ repo }), ["field-form at /repo"], repo);
    }
    assert.deepEqual(faults({ repo: 5 }), ["field-type at /repo"]);
    assert.deepEqual(faults({ rows: [{ issue: 1, waitsOn: [{ issue: 2, repo: "x" }] }] }), [
      "field-form at /rows/0/waitsOn/0/repo",
    ]);
  });

  it("reads the place of the repository board, by its older name where the other is left out", () => {
    assert.deepEqual(modelOf({ links: { repoPage: "b.html", repoBoard: " " } }).links, { repoBoard: "b.html" });
    assert.deepEqual(modelOf({ links: {} }).links, {}, "a links with no link stands");
    assert.equal("links" in modelOf({ links: null }), false);
    assert.deepEqual(faults({ links: { repoPage: 5, repoBoard: "a.html" } }), ["field-type at /links/repoPage"]);
  });

  it("requires what an entry is known by", () => {
    const row = {
      issue: 1,
      waitsOn: [{ why: "x" }],
      blocks: [{}],
      qa: [{}],
      blockedBy: [{ slug: "x" }],
      chain: { current: [{ n: 1 }], next: { n: 1 }, units: [{ slug: "x" }] },
      run: { visits: [{}], qa: [{ verdict: "approved" }] },
    };
    assert.deepEqual(
      faults({
        systems: [{}],
        groups: [{}],
        rows: [{}, row],
        roadmap: [{}, { issue: 1, items: [{}] }],
        unscheduled: [{}],
      }),
      [
        "field-required at /systems/0",
        "field-required at /groups/0",
        "field-required at /rows/0",
        "field-required at /rows/1/waitsOn/0",
        "field-required at /rows/1/blocks/0",
        "field-required at /rows/1/qa/0",
        "field-required at /rows/1/blockedBy/0",
        "field-required at /rows/1/chain/current/0",
        "field-required at /rows/1/chain/next",
        "field-required at /rows/1/chain/units/0",
        "field-required at /rows/1/run/visits/0",
        "field-required at /rows/1/run/visits/0",
        "field-required at /rows/1/run/visits/0",
        "field-required at /rows/1/run/qa/0",
        "field-required at /roadmap/0",
        "field-required at /roadmap/1/items/0",
        "field-required at /unscheduled/0",
      ],
    );
  });

  it("requires what an entry is known by where it is null, empty or white space alone", () => {
    /** @type {readonly (readonly [readonly string[], readonly string[]])[]} */
    const entries = [
      [BLOCKERS, ["issue", "unit"]],
      [[`${ROW}/chain/current/0`, `${ROW}/chain/next`], ["issue", "slug"]],
      [[`${ROW}/chain/units/0`], ["issue", "n"]],
      [["/rows/0", `${ROW}/waitsOn/0`, `${ROW}/blocks/0`, "/roadmap/0", "/roadmap/0/items/0"], ["issue"]],
      [["/unscheduled/0"], ["issue"]],
      [["/systems/0"], ["slug"]],
      [["/groups/0"], ["key"]],
      [REVIEWS, ["pass"]],
    ];
    for (const [places, names] of entries) {
      for (const place of places) {
        for (const absent of [null, "", " \t\n"]) {
          for (const given of [...names.map((name) => [name]), names]) {
            const entry = Object.fromEntries(given.map((name) => [name, absent]));
            assert.deepEqual(faultsOf(withValue(place, entry)), [`field-required at ${place}`], JSON.stringify(entry));
          }
        }
      }
    }
  });

  it("takes an issue once among the units at work and among those that hold one up", () => {
    const lists = [`${ROW}/chain/current`, ...[ROW, ...UNITS].map((holder) => `${holder}/blockedBy`)];
    for (const list of lists) {
      for (const [first, second] of [
        [{ issue: 7 }, { issue: 7 }],
        [{ issue: 7 }, { issue: 7, repo: REPO }],
        [{ issue: 7, repo: "o/lib" }, { issue: 7, repo: "o/lib" }],
        [{ issue: 7, slug: "a" }, { issue: 7, slug: "b" }],
      ]) {
        assert.deepEqual(faultsOf(withValue(list, [first, second])), [`entry-once at ${list}/1/issue`], list);
      }
      const others = [{ issue: 7 }, { issue: 7, repo: "o/lib" }, { issue: 8 }];
      assert.ok(readWorkBoard(withValue(list, others)).success, list);
    }
  });

  it("holds a visit's stamps and every name that enters a key to their form", () => {
    const visit = { step: "plan", from: "2027-01-02T00:00:00Z", to: "2027-01-02T01:00:00Z" };
    /** @param {object} run */
    const ofRun = (run) => faults({ rows: [{ issue: 1, run }] });
    assert.deepEqual(ofRun({ visits: [{ ...visit, to: "2027-01-01T00:00:00Z" }] }), [
      "field-form at /rows/0/run/visits/0/to",
    ]);
    assert.deepEqual(ofRun({ visits: [{ ...visit, from: "2027-01-02" }] }), [
      "field-form at /rows/0/run/visits/0/from",
    ]);
    for (const name of ["a b", "a#b", "a/b", "a\tb", "a\nb"]) {
      assert.deepEqual(ofRun({ visits: [{ ...visit, step: name }] }), ["field-form at /rows/0/run/visits/0/step"]);
      // A JSON Pointer writes a '/' in a key as '~1'.
      assert.deepEqual(ofRun({ asBuilt: { [name]: 1 } }), [
        `field-form at /rows/0/run/asBuilt/${name.replace("/", "~1")}`,
      ]);
      assert.deepEqual(faults({ groups: [{ key: name }] }), ["field-form at /groups/0/key"]);
      const chain = { current: [{ slug: name }], next: { slug: name }, units: [{ n: 1, slug: name }] };
      assert.deepEqual(faults({ rows: [{ issue: 1, blockedBy: [{ unit: 1, slug: name }], chain }] }), [
        "field-form at /rows/0/blockedBy/0/slug",
        "field-form at /rows/0/chain/current/0/slug",
        "field-form at /rows/0/chain/next/slug",
        "field-form at /rows/0/chain/units/0/slug",
      ]);
    }
    assert.deepEqual(ofRun({ asBuilt: { "": 1 } }), ["field-form at /rows/0/run/asBuilt/"]);
  });

  it("takes an entry once in its list", () => {
    const visit = { step: "plan", to: "2027-01-02T01:00:00Z" };
    const row = {
      issue: 1,
      waitsOn: [{ issue: 2 }, null, { issue: 2, repo: REPO }, { issue: 2, repo: "o/lib" }],
      blocks: [
        { issue: 2, repo: "o/lib" },
        { issue: 2, repo: "o/lib" },
      ],
      qa: [{ pass: 1 }, { pass: 1 }],
      blockedBy: [{ unit: 1 }, { unit: 1 }],
      chain: {
        current: [{ slug: "a" }, { slug: "a" }],
        units: [{ n: 1, issue: 5 }, { n: 1 }, { n: 1 }, { n: 2, issue: 5 }],
      },
      run: {
        visits: [
          { ...visit, from: "2027-01-02T00:00:00Z" },
          { ...visit, from: "2027-01-02 01:00:00.7+0100" },
        ],
        qa: [{ pass: 3 }, { pass: 3 }],
      },
    };
    const item = { issue: 5, repo: "o/lib" };
    assert.deepEqual(
      faults({
        systems: [{ slug: "a" }, { slug: "a" }],
        groups: [{ key: "a" }, { key: "a" }],
        rows: [row, { issue: 1 }],
        roadmap: [{ issue: 1, items: [item, { issue: 5 }, item] }, { issue: 1 }],
        unscheduled: [{ issue: 1 }, { issue: 1 }],
      }),
      [
        "entry-once at /systems/1/slug",
        "entry-once at /groups/1/key",
        "entry-once at /rows/0/waitsOn/2/issue",
        "entry-once at /rows/0/blocks/1/issue",
        "entry-once at /rows/0/qa/1/pass",
        "entry-once at /rows/0/blockedBy/1/unit",
        "entry-once at /rows/0/chain/current/1/slug",
        "entry-once at /rows/0/chain/units/2/n",
        "entry-once at /rows/0/chain/units/3/issue",
        "entry-once at /rows/0/run/visits/1/step",
        "entry-once at /rows/0/run/qa/1/pass",
        "entry-once at /rows/1/issue",
        "entry-once at /roadmap/0/items/2/issue",
        "entry-once at /roadmap/1/issue",
        "entry-once at /unscheduled/1/issue",
      ],
    );
  });

  it("gives a run's fault at its place in the Row", () => {
    const visit = { from: "2027-01-01T00:00:00Z", to: "2027-01-01T01:00:00Z" };
    assert.deepEqual(faults({ rows: [{ issue: 1, run: { visits: [visit] } }] }), [
      "field-required at /rows/0/run/visits/0",
    ]);
  });

  it("gives every problem, in the order of the document", () => {
    const document = {
      rows: [{ run: { visits: [{ from: 5, step: "x y", to: "x" }] }, title: 5, issue: 0 }],
      asOf: 5,
      schema: "work-board/1",
      live: { worktrees: -1 },
    };
    assert.deepEqual(faultsOf(document), [
      "field-required at ",
      "field-type at /rows/0/run/visits/0/from",
      "field-form at /rows/0/run/visits/0/step",
      "field-form at /rows/0/run/visits/0/to",
      "field-type at /rows/0/title",
      "field-form at /rows/0/issue",
      "field-type at /asOf",
      "field-form at /live/worktrees",
    ]);
  });
});
