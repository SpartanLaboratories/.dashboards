// Holds src/boards/plan-board/read.js: the reading of the data of an issue's board into its model, and the problems of
// data that is at fault.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PLAN_BOARD_SCHEMA, readPlanBoard } from "../../../../src/boards/plan-board/read.js";
import { FOLDER, assertLeftOutAlike, assertRefused, faultsOf, messagesOf, modelOf, planData } from "./models.js";

const STAMP = "2027-01-01T10:00:00Z";
// 2027-01-01 is the 20,819th day after 1970-01-01, and 1798797600 is 10:00 of it in seconds from 1970.
const TEN = { written: STAMP, stamp: STAMP, seconds: 1798797600, day: 20819 };
const DAY = { written: "2027-01-02", day: 20820 };

const noRun = {
  interview: [],
  asked: [],
  questions: [],
  architecture: [],
  stages: [],
  document: [],
  qa: [],
  open: [],
  steps: [],
  current: [],
  waitsOn: [],
  blocks: [],
  waits: [],
  outages: [],
  history: [],
  rowNames: [],
  recon: [],
};

/** A dump with every figure. */
const dump = {
  merge: "abc1234",
  dumps: 1,
  changed: true,
  lines: [420, 455],
  classes: [40, 43],
  members: [210, 231],
  added: { classes: 4, members: 25 },
  removed: { classes: 1, members: 4 },
};
const statement = {
  text: "It stands.",
  state: "amended",
  ref: "plan.md#1-a",
  label: "1.2",
  refNumber: { ref: "plan.md#1-a", label: "1", from: "x" },
  excerpt: { ref: "plan.md#1-a", heading: "A", paragraph: "p" },
};

/** The record of a run as the reader gives one that holds nothing. */
const noRecord = { visits: [], untimed: 0, asBuilt: [], qa: [] };
/** The small fields of a board and of a unit, each with every field the board reads. */
const SMALL = {
  roadmap: {
    issue: 9,
    title: "Roadmap",
    asOf: STAMP,
    items: [
      { issue: 3, repo: "o/lib", title: "t", state: "OPEN", stateReason: "completed", ref: "plan.md#a", section: "S" },
      { issue: 4, repo: "o/r" },
    ],
  },
  followUps: [{ issue: 7, repo: "o/lib", title: "t", note: "n", name: "F1" }, { name: "F2" }, { note: "n" }],
  notes: { "b note": "one", a: ["x", { what: "y", when: STAMP }] },
  documents: [{ label: "Plan", path: "plan.md", note: "n" }, { note: "alone" }],
  trail: [{ date: STAMP, label: "l", ref: "r", column: "gap" }],
  links: { repoBoard: "../../dashboards/index.html", repoPage: "../../index.html", workBoard: "../index.html" },
  rows: [
    {
      id: "a",
      unit: {
        run: { untimed: 1, rows: 2, merged: "2027-01-02" },
        runs: [{ issue: 5, run: { untimed: 3 } }],
        dates: { created: "2027-01-02", landed: STAMP },
        reading: { created: STAMP, landed: { date: "2027-01-02" } },
      },
    },
  ],
};
const UNIT = "rows.0.unit";
/** A value of another JSON type than its field's, at each of the small fields. */
const SMALL_OF_ANOTHER_TYPE = {
  roadmap: 5,
  "roadmap.issue": "9",
  "roadmap.title": 5,
  "roadmap.asOf": 5,
  "roadmap.items": {},
  "roadmap.items.0": 5,
  "roadmap.items.0.issue": "3",
  "roadmap.items.0.repo": 5,
  "roadmap.items.0.title": 5,
  "roadmap.items.0.state": 5,
  "roadmap.items.0.stateReason": 5,
  "roadmap.items.0.ref": 5,
  "roadmap.items.0.section": 5,
  followUps: {},
  "followUps.0": 5,
  "followUps.0.issue": "7",
  "followUps.0.repo": 5,
  "followUps.0.title": 5,
  "followUps.0.note": 5,
  "followUps.0.name": 5,
  notes: [],
  "notes.b note": {},
  "notes.a": 5,
  "notes.a.0": 5,
  "notes.a.1": [],
  "notes.a.1.what": 5,
  "notes.a.1.when": 5,
  "documents.0.note": 5,
  "trail.0.column": 5,
  "links.repoBoard": 5,
  "links.repoPage": 5,
  "links.workBoard": 5,
  [`${UNIT}.run`]: 5,
  [`${UNIT}.run.untimed`]: "1",
  [`${UNIT}.runs`]: {},
  [`${UNIT}.runs.0`]: 5,
  [`${UNIT}.runs.0.issue`]: "5",
  [`${UNIT}.runs.0.run`]: 5,
  [`${UNIT}.runs.0.run.untimed`]: "3",
  [`${UNIT}.dates`]: 5,
  [`${UNIT}.dates.created`]: 5,
  [`${UNIT}.dates.landed`]: 5,
  [`${UNIT}.reading.created`]: 5,
  [`${UNIT}.reading.landed`]: 5,
  [`${UNIT}.reading.landed.date`]: 5,
};

/** @param {unknown} value */
function assertFrozen(value) {
  if (typeof value === "object" && value !== null) {
    assert.ok(Object.isFrozen(value), JSON.stringify(value));
    Object.values(value).forEach(assertFrozen);
  }
}

/** @param {object} fields */
const rowOf = (fields) => modelOf({ rows: [{ id: "a", ...fields }] }).rows[0];
/** @param {object} fields */
const faults = (fields) => faultsOf(planData(fields));

describe("src/boards/plan-board/read.js", () => {
  it("reads the smallest board", () => {
    const outcome = readPlanBoard({ schema: PLAN_BOARD_SCHEMA, repo: "o/r", issue: 1 });
    assert.deepEqual(outcome, {
      success: true,
      value: {
        repo: "o/r",
        issue: 1,
        folder: "docs/plans",
        tracking: false,
        spans: false,
        systems: [],
        issueBoards: [],
        milestones: [],
        trail: [],
        documents: [],
        rows: [],
        followUps: [],
        notes: [],
        run: noRun,
      },
    });
  });

  it("reads each field of a board and of a Row", () => {
    const data = planData({
      kind: "tracking",
      spans: "repositories",
      title: "t",
      issueTitle: "i",
      function: "f",
      status: "building",
      branch: "feat/x",
      sized: STAMP,
      parent: { issue: "o/lib#5", title: "p", board: "../5-p/dashboard.html" },
      fixOf: { issue: 6 },
      baseline: { ref: "main", sha: "abc1234", date: "2027-01-02" },
      asBuilt: {
        ref: "main",
        sha: "abc1234",
        date: "2027-01-02",
        at: STAMP,
        pr: 3,
        merge: "abc1234",
        version: "1.0.0",
        into: "feat/y",
        landedWith: [34],
        commits: [{ sha: "abc1234", at: STAMP, step: "plan" }],
        approx: [{ step: "plan", visit: 1, since: STAMP, ended: STAMP, source: "trail" }],
      },
      closed: { at: STAMP },
      systems: [{ slug: "s", name: "S", top: "T", slot: 2, status: "planned", board: "b.html", page: "p.html" }],
      links: { boards: { s: "b.html" }, pages: { s: "p.html" } },
      issueBoards: { 7: "../7-x/dashboard.html" },
      milestones: [{ date: STAMP, column: "gap", label: "l", ref: "r", note: "n" }],
      trail: [{ date: STAMP, label: "l", ref: "r", column: "gap" }],
      documents: [{ label: "Plan", path: "plan.md", note: "n" }],
      foundation: { considered: true, at: STAMP },
      wip: { step: "plan" },
      rows: [
        {
          id: "a",
          group: "G",
          name: "A",
          system: "s",
          where: "w",
          gap: { kind: "k", summary: "s", detail: "d", evidence: ["e"], source: "s", link: "l" },
          options: [
            {
              id: "x",
              name: "X",
              signature: "x()",
              summary: "s",
              verdict: "partial",
              chosen: true,
              why: "w",
              wins: "y",
              source: "s",
              link: "l",
            },
          ],
          verdict: {
            kind: "build",
            list: "numbered",
            statements: [statement, { text: " " }],
            summary: "s",
            defense: "d",
            steps: [{ id: "1", what: "w", files: ["f"], check: "c", link: "l" }],
            tests: ["t"],
            risks: ["r"],
            leaves: ["v"],
            source: "s",
            link: "l",
          },
          asBuilt: {
            state: "amended",
            statements: [{ text: "Built." }],
            summary: "s",
            changes: [{ what: "w", why: "y", when: "n", ref: "r", link: "l", settles: "x" }],
            files: ["f"],
            tests: "t",
            commits: ["abc1234"],
            verified: "v",
            issue: "o/lib#8",
            into: "feat/y",
            pr: 4,
            merge: "abc1234",
            link: "l",
          },
          unit: {
            n: 1,
            slug: "u",
            issue: 9,
            blockedBy: [{ unit: 2 }, "o/lib#5"],
            versions: "1.0",
            branch: "feat/u",
            folder: "9-u",
            board: "9-u/dashboard.html",
            live: { step: "qa" },
            landing: { pr: 5, merge: "abc1234", into: "feat/y", landedWith: [43] },
            prior: "landed",
            reading: {
              unread: true,
              status: "building",
              step: "plan",
              board: "https://e.example/",
              asOf: STAMP,
              chain: { landed: 1, total: 2, started: true },
            },
            needs: [{ from: 9, artifact: "g:a", version: "1.0", out: true }, {}],
            after: [{ unit: 2 }],
            dump,
          },
        },
      ],
    });
    const before = JSON.stringify(data);
    const outcome = readPlanBoard(data);
    assert.ok(outcome.success);
    assert.deepEqual(outcome.value, {
      repo: "o/r",
      issue: 1,
      folder: FOLDER,
      tracking: true,
      spans: true,
      title: "t",
      issueTitle: "i",
      function: "f",
      status: "building",
      branch: "feat/x",
      sized: TEN,
      parent: { issue: 5, repo: "o/lib", title: "p", board: "../5-p/dashboard.html" },
      fixOf: { issue: 6 },
      baseline: { ref: "main", sha: "abc1234", date: DAY },
      asBuilt: {
        ref: "main",
        sha: "abc1234",
        date: DAY,
        at: TEN,
        pr: 3,
        merge: "abc1234",
        version: "1.0.0",
        into: "feat/y",
        landedWith: [34],
        commits: [{ sha: "abc1234", at: TEN, step: "plan" }],
        approx: [{ step: "plan", visit: 1, since: TEN, ended: TEN, source: "trail" }],
      },
      closed: { at: TEN },
      systems: [{ slug: "s", name: "S", top: "T", slot: 2, status: "planned", board: "b.html", page: "p.html" }],
      links: { boards: [["s", "b.html"]], pages: [["s", "p.html"]] },
      issueBoards: [[7, "../7-x/dashboard.html"]],
      milestones: [{ date: TEN, column: "gap", label: "l", ref: "r", note: "n" }],
      trail: [{ date: TEN, label: "l", ref: "r", phase: "gap" }],
      documents: [{ label: "Plan", path: "plan.md", note: "n" }],
      foundation: { considered: true },
      followUps: [],
      notes: [],
      run: { ...noRun, step: "plan" },
      rows: [
        {
          id: "a",
          group: "G",
          name: "A",
          system: "s",
          where: "w",
          gap: { kind: "k", summary: "s", detail: "d", evidence: ["e"], source: "s", link: "l" },
          options: [
            {
              id: "x",
              name: "X",
              signature: "x()",
              summary: "s",
              verdict: "partial",
              chosen: true,
              why: "w",
              wins: "y",
              source: "s",
              link: "l",
            },
          ],
          verdict: {
            kind: "build",
            numbered: true,
            statements: [statement],
            summary: "s",
            defense: "d",
            steps: [{ id: "1", what: "w", files: ["f"], check: "c", link: "l" }],
            tests: ["t"],
            risks: ["r"],
            leaves: ["v"],
            source: "s",
            link: "l",
          },
          asBuilt: {
            state: "amended",
            statements: [{ text: "Built." }],
            summary: "s",
            changes: [{ what: "w", why: "y", when: "n", ref: "r", link: "l", settles: { option: "x" } }],
            files: ["f"],
            tests: "t",
            commits: ["abc1234"],
            verified: "v",
            issue: { issue: 8, repo: "o/lib" },
            into: "feat/y",
            pr: 4,
            merge: "abc1234",
            link: "l",
          },
          unit: {
            n: 1,
            slug: "u",
            named: { issue: 9 },
            blockedBy: [{ unit: 2 }, { issue: 5, repo: "o/lib" }],
            versions: "1.0",
            branch: "feat/u",
            folder: "9-u",
            board: "9-u/dashboard.html",
            live: { ...noRun, step: "qa" },
            landing: { pr: 5, merge: "abc1234", into: "feat/y", landedWith: [43] },
            prior: "landed",
            reading: {
              unread: true,
              status: "building",
              step: "plan",
              board: "https://e.example/",
              asOf: TEN,
              chain: { landed: 1, total: 2, started: true },
            },
            needs: [{ from: { issue: 9 }, artifact: "g:a", version: "1.0", out: true }, { out: false }],
            after: [{ unit: 2 }],
            dump,
          },
        },
      ],
    });
    assertFrozen(outcome.value);
    assert.equal(JSON.stringify(data), before);
    assert.deepEqual(rowOf({ unit: { n: 1, slug: "u" } })?.unit?.named, { unit: 1, slug: "u" });
  });

  it("takes the folder from the data, else from the slug", () => {
    assert.equal(modelOf({ folder: "docs/plans/2-b/" }).folder, "docs/plans/2-b");
    assert.equal(modelOf({ folder: null, slug: "2-b" }).folder, "docs/plans/2-b");
    assert.equal(modelOf({ folder: null }).folder, "docs/plans");
    assert.deepEqual(faults({ folder: "../x" }), ["field-form at '/folder'"]);
    assert.deepEqual(faults({ folder: null, slug: "../x" }), ["field-form at '/slug'"]);
  });

  it("reads the kind and the roadmap", () => {
    assert.equal(modelOf({ kind: "tracking" }).tracking, true);
    assert.equal(modelOf({ kind: "odd" }).tracking, false);
    assert.equal(modelOf({ spans: "x" }).spans, true);
  });

  it("requires repo, issue and each thing's name", () => {
    assert.deepEqual(faultsOf({ schema: "plan-board/1", issue: 1 }), ["field-required at ''"]);
    assert.deepEqual(faultsOf({ schema: "plan-board/1", repo: "o/r" }), ["field-required at ''"]);
    assert.deepEqual(faults({ rows: [{ name: "A" }] }), ["field-required at '/rows/0'"]);
    assert.deepEqual(faults({ rows: [{ id: "a", options: [{}] }] }), ["field-required at '/rows/0/options/0'"]);
    // Two with no slug are two faults, and neither is told that it stands twice.
    assert.deepEqual(faults({ systems: [{ name: "S" }, { name: "T" }] }), [
      "field-required at '/systems/0'",
      "field-required at '/systems/1'",
    ]);
    assert.deepEqual(faults({ parent: { title: "p" } }), ["field-required at '/parent'"]);
    assert.deepEqual(faultsOf({ repo: "o/r", issue: 1 }), ["data-document at ''"]);
    assert.deepEqual(faultsOf({ schema: "plan-board/2" }), ["data-document at '/schema'"]);
  });

  it("holds Rows, options, systems, a filed unit and a unit's number once", () => {
    assert.deepEqual(faults({ rows: [{ id: "a" }, { id: "a" }] }), ["entry-once at '/rows/1/id'"]);
    const options = [{ id: "x" }, { id: "x" }];
    assert.deepEqual(faults({ rows: [{ id: "a", options }] }), ["entry-once at '/rows/0/options/1/id'"]);
    assert.deepEqual(faults({ systems: [{ slug: "s" }, { slug: "s" }] }), ["entry-once at '/systems/1/slug'"]);
    /** @param {object} first @param {object} second */
    const units = (first, second) =>
      faults({
        rows: [
          { id: "a", unit: first },
          { id: "b", unit: second },
        ],
      });
    assert.deepEqual(units({ issue: 5 }, { issue: "o/r#5" }), ["entry-once at '/rows/1/unit/issue'"]);
    assert.deepEqual(units({ n: 1 }, { n: 1 }), ["entry-once at '/rows/1/unit/n'"]);
    const outcome = readPlanBoard(planData({ rows: [{ id: "a", unit: { n: 1 } }, null, { id: "b", unit: { n: 1 } }] }));
    assert.ok(!outcome.success);
    // An entry twice in one list is told that it must stand once in its list, not on the board.
    //language=RegExp
    assert.match(outcome.problems[0]?.message ?? "", /^must stand once on the board\. /u);
  });

  it("reads the issues that landed together with one", () => {
    /** @param {unknown} [landedWith] */
    const asBuilt = (landedWith) => ({ asBuilt: { landedWith } });
    /** @param {unknown} [landedWith] */
    const unit = (landedWith) => ({ rows: [{ id: "a", unit: { landing: { landedWith } } }] });
    assert.deepEqual(modelOf(asBuilt([34, 43])).asBuilt?.landedWith, [34, 43]);
    assert.deepEqual(modelOf(unit([34, 43])).rows[0]?.unit?.landing?.landedWith, [34, 43]);
    assert.deepEqual(faults(asBuilt([34, 34])), ["entry-once at '/asBuilt/landedWith/1'"]);
    assert.deepEqual(faults(unit([34, 34])), ["entry-once at '/rows/0/unit/landing/landedWith/1'"]);
    assert.deepEqual(faults(asBuilt([0])), ["field-form at '/asBuilt/landedWith/0'"]);
    assert.deepEqual(faults(unit([0])), ["field-form at '/rows/0/unit/landing/landedWith/0'"]);
    assert.deepEqual(modelOf(asBuilt()).asBuilt?.landedWith, []);
    assert.deepEqual(modelOf(unit()).rows[0]?.unit?.landing?.landedWith, []);
  });

  it("reads a change's settled option in both forms", () => {
    /** @param {unknown} settles */
    const change = (settles) => ({ asBuilt: { changes: [{ settles }] } });
    assert.deepEqual(rowOf(change("b"))?.asBuilt?.changes, [{ settles: { option: "b" } }]);
    assert.deepEqual(rowOf(change({ option: "b", verdict: "declined" }))?.asBuilt?.changes, [
      { settles: { option: "b", verdict: "declined" } },
    ]);
    assert.deepEqual(faults({ rows: [{ id: "a", ...change(5) }] }), [
      "field-form at '/rows/0/asBuilt/changes/0/settles'",
    ]);
  });

  it("reads a dump with all its figures, else none", () => {
    assert.deepEqual(rowOf({ unit: { dump } })?.unit?.dump, dump);
    /** @type {readonly object[]} */
    const lacking = [
      ...["dumps", "lines", "classes", "members", "added", "removed"].map((name) => ({ [name]: null })),
      { lines: [420] },
      { added: { classes: 4 } },
      { removed: { members: 4 } },
    ];
    for (const fields of lacking) {
      assert.equal(rowOf({ unit: { dump: { ...dump, ...fields } } })?.unit?.dump, undefined, JSON.stringify(fields));
    }
  });

  it("reads a chain's figures in both halves, else none", () => {
    /** @param {object} chain */
    const read = (chain) => rowOf({ unit: { reading: { chain } } })?.unit?.reading;
    assert.deepEqual(read({ landed: 1, total: 2 }), { unread: false, chain: { landed: 1, total: 2, started: false } });
    assert.deepEqual(read({ landed: 1 }), { unread: false });
    assert.deepEqual(read({ total: 2 }), { unread: false });
  });

  it("reads past what it does not draw", () => {
    const run = { updating: 5, waits: [{ by: 5 }], outages: [{ reason: 5 }], line: { at: 5 }, plan: { since: 5 } };
    const reviews = { qa: [{ pass: 1, reportCopy: 5, startUnrecorded: 5 }] };
    const points = { open: [{ text: "p", copy: 5, shownOpen: 5 }], questions: [{ question: "q", note: 5 }] };
    const wip = { ...run, ...reviews, ...points };
    const mirror = { ...wip, recon: { plan: { reconstructed: 5 } } };
    const reading = { status: "building", odd: 5 };
    const record = { activeMs: 5, sized: 5 };
    const unit = {
      closedOutside: 5,
      entry: 5,
      run: record,
      runs: [{ issue: 2, run: record, odd: 5 }],
      tests: { base: 5, updated: 5 },
      dates: { odd: 5 },
      reading,
      needs: [{ since: 5 }],
      live: mirror,
    };
    const lines = { files: 1, add: 1, del: 1 };
    const footprint = { computed: { from: 5 }, totals: { ...lines, byKind: {} }, tree: [], largest: [], rest: {} };
    const given = modelOf({
      $comment: 5,
      odd: 5,
      impact: {
        changes: [{ what: "w", link: 5, source: 5 }],
        dump: { computed: { from: 5 }, dumps: [{ module: 5 }] },
      },
      tests: { base: 5, updated: 5 },
      roadmap: { issue: 3, odd: 5, items: [{ issue: 4, odd: 5 }] },
      followUps: [{ issue: 5, odd: 5 }],
      notes: { n: [{ what: "w", retime: 5, backfill: 5, reword: 5 }] },
      documents: [{ odd: 5 }],
      links: { odd: 5 },
      foundation: { at: 5, function: 5 },
      trail: [{ odd: 5 }],
      asBuilt: { footprint },
      wip,
      rows: [{ id: "a", unit, verdict: { statements: [{ text: "t", excerpt: { hash: 5 } }] } }],
    });
    const bare = {
      waits: [{}],
      outages: [{}],
      line: {},
      plan: {},
      qa: [{ pass: 1 }],
      open: [{ text: "p" }],
      questions: [{ question: "q" }],
    };
    const expected = modelOf({
      impact: { changes: [{ what: "w" }], dump: { computed: {}, dumps: [{}] } },
      tests: {},
      roadmap: { issue: 3, items: [{ issue: 4 }] },
      followUps: [{ issue: 5 }],
      notes: { n: [{ what: "w" }] },
      documents: [{}],
      links: {},
      foundation: {},
      trail: [{}],
      asBuilt: { footprint: { totals: { ...lines, byKind: {} }, tree: [], largest: [], rest: {} } },
      wip: bare,
      rows: [
        {
          id: "a",
          unit: {
            run: {},
            runs: [{ issue: 2, run: {} }],
            tests: {},
            dates: {},
            reading: { status: "building" },
            needs: [{}],
            live: { ...bare, recon: { plan: {} } },
          },
          verdict: { statements: [{ text: "t", excerpt: {} }] },
        },
      ],
    });
    assert.deepEqual(given, expected);
  });

  it("reads the older forms", () => {
    const model = modelOf({
      links: { pages: { s: "p.html" } },
      systems: [{ slug: "s", page: "p.html" }],
      wip: { remediation: { steps: [{ what: "Fixes" }] } },
      rows: [{ id: "a", verdict: { summary: "s" } }],
    });
    assert.deepEqual(model.links, { boards: [], pages: [["s", "p.html"]] });
    assert.equal(model.systems[0]?.page, "p.html");
    assert.equal(model.run.remediation?.steps[0]?.name, "Fixes");
    assert.equal(model.rows[0]?.verdict?.summary, "s");
  });

  it("refuses a fault in a unit's mirror at its place", () => {
    assert.deepEqual(faults({ rows: [{ id: "a", unit: { live: { qaMax: "x" } } }] }), [
      "field-type at '/rows/0/unit/live/qaMax'",
    ]);
  });

  it("gives every problem in the document's order", () => {
    assert.deepEqual(faults({ wip: { qaMax: "x" }, rows: [{}], title: 5 }), [
      "field-type at '/wip/qaMax'",
      "field-required at '/rows/0'",
      "field-type at '/title'",
    ]);
  });

  it("reads each of the small fields absent, empty, of another type, of another form or unknown", () => {
    const before = JSON.stringify(SMALL);
    const model = modelOf(SMALL);
    assert.deepEqual(model.roadmap, {
      issue: 9,
      title: "Roadmap",
      asOf: TEN,
      items: [
        {
          issue: 3,
          repo: "o/lib",
          title: "t",
          state: "OPEN",
          stateReason: "completed",
          ref: "plan.md#a",
          section: "S",
        },
        { issue: 4 },
      ],
    });
    assert.deepEqual(model.followUps, [
      { issue: 7, repo: "o/lib", title: "t", note: "n", name: "F1" },
      { name: "F2" },
      { note: "n" },
    ]);
    assert.deepEqual(model.notes, [
      ["a", [{ what: "x" }, { what: "y", when: TEN }]],
      ["b note", [{ what: "one" }]],
    ]);
    assert.deepEqual(model.documents, [{ label: "Plan", path: "plan.md", note: "n" }, { note: "alone" }]);
    assert.deepEqual(model.trail, [{ date: TEN, label: "l", ref: "r", phase: "gap" }]);
    assert.deepEqual(model.links, {
      boards: [],
      pages: [],
      repoBoard: "../../dashboards/index.html",
      repoPage: "../../index.html",
      workBoard: "../index.html",
    });
    const unit = model.rows[0]?.unit;
    assert.deepEqual(unit?.run, { ...noRecord, untimed: 1, rows: 2, merged: DAY });
    assert.deepEqual(unit?.runs, [{ issue: 5, run: { ...noRecord, untimed: 3 } }]);
    assert.deepEqual(unit?.dates, { created: DAY, landed: TEN });
    assert.deepEqual(unit?.reading, { unread: false, created: TEN, landed: DAY });
    assertFrozen(model);
    assert.equal(JSON.stringify(SMALL), before);

    // Absent.
    const bare = modelOf({ links: {}, rows: [{ id: "a", unit: {} }] });
    assert.equal(bare.roadmap, undefined);
    assert.deepEqual(bare.followUps, []);
    assert.deepEqual(bare.notes, []);
    assert.deepEqual(bare.links, { boards: [], pages: [] });
    assert.equal(modelOf({}).links, undefined);
    assert.deepEqual(modelOf({ roadmap: { issue: 9 } }).roadmap, { issue: 9, items: [] });
    assert.deepEqual(
      [bare.rows[0]?.unit?.run, bare.rows[0]?.unit?.runs, bare.rows[0]?.unit?.dates, bare.rows[0]?.unit?.tests],
      [undefined, undefined, undefined, undefined],
    );

    // Empty: null, an empty string and white space alone read as the field left out.
    assertLeftOutAlike(SMALL, Object.keys(SMALL_OF_ANOTHER_TYPE));

    // Of another type, and of another form.
    assertRefused(SMALL, "field-type", SMALL_OF_ANOTHER_TYPE);
    assert.deepEqual(messagesOf(planData({ notes: { a: 5, b: ["x", 5] } })), [
      "must be a string or a list. Received type number (5)",
      "must be a string or an object. Received type number (5)",
    ]);
    assertRefused(SMALL, "field-form", {
      "roadmap.issue": 0,
      "roadmap.items.0.issue": 1.5,
      "roadmap.items.0.repo": "lib",
      "followUps.0.issue": -1,
      "followUps.0.repo": "o/lib/x",
      [`${UNIT}.run.untimed`]: -1,
      [`${UNIT}.runs.0.issue`]: 0,
    });
    const record = { visits: [{ from: STAMP, to: STAMP }], qa: [{}] };
    assert.deepEqual(faults({ rows: [{ id: "a", unit: { run: record } }] }), [
      "field-required at '/rows/0/unit/run/visits/0'",
      "field-required at '/rows/0/unit/run/qa/0'",
    ]);

    // Unknown: a state and a phase no table knows, and a moment that names no day, are kept as they are written.
    const odd = modelOf({
      roadmap: { issue: 9, items: [{ issue: 3, state: "odd", stateReason: "odd" }] },
      trail: [{ column: "odd" }],
      links: { repoBoard: "https://e.example/" },
      rows: [{ id: "a", unit: { dates: { created: "soon" } } }],
    });
    assert.deepEqual(odd.roadmap?.items, [{ issue: 3, state: "odd", stateReason: "odd" }]);
    assert.deepEqual(odd.trail, [{ phase: "odd" }]);
    assert.equal(odd.links?.repoBoard, "https://e.example/");
    assert.deepEqual(odd.rows[0]?.unit?.dates, { created: { written: "soon" } });
  });

  it("leaves out an item, a follow-up and a note that say nothing", () => {
    const model = modelOf({
      roadmap: { issue: 9, items: [{ title: "t", state: "open" }, { issue: 3 }, {}] },
      followUps: [{ title: "t" }, { repo: "o/lib", title: "t" }, {}, { issue: 2 }, { name: "n" }, { note: "n" }],
      notes: { a: [], b: "", c: [{ when: STAMP }], d: [{ when: STAMP }, "x"], e: [" ", null, {}], f: " " },
    });
    assert.deepEqual(model.roadmap?.items, [{ issue: 3 }]);
    assert.deepEqual(model.followUps, [{ issue: 2 }, { name: "n" }, { note: "n" }]);
    assert.deepEqual(model.notes, [["d", [{ what: "x" }]]]);
    assert.equal(modelOf({ roadmap: { title: "t", items: [{ issue: 3 }] } }).roadmap, undefined);
    assert.deepEqual(modelOf({ followUps: [{ issue: 2, name: "n" }] }).followUps, [{ issue: 2, name: "n" }]);
  });

  it("takes a unit's own days where they stand, else those read of its board", () => {
    const reading = { created: "2027-01-05", landed: { date: "2027-01-06" } };
    const FIFTH = { written: "2027-01-05", day: 20823 };
    const SIXTH = { written: "2027-01-06", day: 20824 };
    /** @param {object} unit */
    const days = (unit) => rowOf({ unit })?.unit?.dates;
    assert.deepEqual(days({ dates: { created: "2027-01-02" }, reading }), { created: DAY });
    assert.deepEqual(days({ dates: { landed: "2027-01-02" }, reading }), { landed: DAY });
    assert.deepEqual(days({ dates: { created: "2027-01-07", landed: "2027-01-02" }, reading }), {
      created: { written: "2027-01-07", day: 20825 },
      landed: DAY,
    });
    assert.deepEqual(days({ dates: {}, reading }), {});
    assert.deepEqual(days({ reading }), { created: FIFTH, landed: SIXTH });
    assert.deepEqual(days({ dates: null, reading }), { created: FIFTH, landed: SIXTH });
    assert.deepEqual(days({ reading: { created: "2027-01-05" } }), { created: FIFTH });
    assert.deepEqual(days({ reading: { landed: { date: "2027-01-06" } } }), { landed: SIXTH });
    assert.equal(days({ reading: { landed: {} } }), undefined);
    assert.equal(days({}), undefined);
    assert.deepEqual(rowOf({ unit: { dates: { created: "2027-01-02" }, reading } })?.unit?.reading, {
      unread: false,
      created: FIFTH,
      landed: SIXTH,
    });
  });

  it("tells a unit with no run from one whose units ran", () => {
    /** @param {object} unit */
    const ran = (unit) => {
      const read = rowOf({ unit })?.unit;
      return [read?.run, read?.runs];
    };
    const run = { untimed: 1 };
    const record = { ...noRecord, untimed: 1 };
    assert.deepEqual(ran({ run }), [record, undefined]);
    assert.deepEqual(ran({ runs: [{ issue: 5, run }, { issue: 6, run: {} }] }), [
      undefined,
      [
        { issue: 5, run: record },
        { issue: 6, run: noRecord },
      ],
    ]);
    assert.deepEqual(ran({ runs: [] }), [undefined, []]);
    assert.deepEqual(ran({}), [undefined, undefined]);
    assert.deepEqual(ran({ runs: null }), [undefined, undefined]);
    assert.deepEqual(ran({ runs: [{ issue: 5 }, { run }, {}, null] }), [undefined, []]);
    assert.deepEqual(ran({ run, runs: [] }), [record, []]);
  });
});
