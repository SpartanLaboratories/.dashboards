// Holds the issue board's kind for data at fault and data of great size: whatever stands at any place of a board's
// data, the fields of the other Tabs among them, it gives a valid tree or the data's problems and never throws; and
// an issue board of two hundred Rows, a tracking board of a hundred units, a run of a thousand visits, wide and deep
// substages, a thousand test classes with forty stages by two hundred Rows, the lines of five thousand folders, and a
// hundred units in one chain with a run, tests and a dump each are each made and validated in seconds.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { planBoard } from "../../../../src/boards/plan-board/kind.js";
import { validate } from "../../../../src/elements/validate.js";
import { ODD, RULES, changed, leads, placesOf } from "../support.js";

/** @import { Tree } from "../../../../src/elements/types.js" */

//region Data that holds every field of the header, Design, Timeline and the run
const AT = "2031-03-01T08:00:00Z";
const LATER = "2031-03-01T09:00:00Z";
const ROUND = { started: AT, finished: LATER, report: "One found.", result: "sent back", reopened: "One more came." };
const PLAN_STAGE = { id: "check", state: "done", late: true, ...ROUND, rounds: [ROUND] };
const FIX_STAGE = {
  id: "fix",
  name: "The fix",
  what: "Fixes it",
  state: "current",
  started: AT,
  finished: LATER,
  report: "It is fixed.",
  reopened: "One more came.",
  rounds: [ROUND],
};
const QUESTION = {
  text: "Which one?",
  options: ["The first.", "The second."],
  answer: "The first.",
  asked: AT,
  answered: LATER,
  step: "plan",
};

/** What a run and a visit of its history both hold, each field once. */
const FACTS = {
  interview: [QUESTION],
  asked: [QUESTION],
  questions: [
    {
      question: "how-many",
      rows: ["reader"],
      findings: "research/how-many.md",
      state: "returned",
      started: AT,
      returned: LATER,
    },
  ],
  research: { phase: "research", drafted: 2, since: { research: AT }, nothing: true },
  plan: { state: "writing", from: "parent", pass: 2, against: "architecture.md", stages: [PLAN_STAGE] },
  architecture: { stages: [PLAN_STAGE] },
  stages: [
    {
      id: "S1",
      name: "The reader",
      state: "current",
      brief: "Reads a file once.",
      kind: "check",
      ref: "plan.md#21-the-reader",
      rows: ["reader"],
      started: AT,
      finished: LATER,
      report: "It reads.",
      result: "passed",
      late: true,
      steps: [
        {
          id: "one",
          name: "One",
          state: "done",
          finished: LATER,
          steps: [{ id: "below", name: "Below", state: "current", finished: LATER, steps: [] }],
        },
      ],
    },
  ],
  remediation: { pass: 1, route: "correction", steps: [FIX_STAGE] },
  document: { tasks: [FIX_STAGE] },
  qa: [
    {
      pass: 1,
      verdict: "changes-requested",
      route: "correction",
      note: "The end was not read.",
      report: "build/report.html",
      date: "2031-03-01",
      at: LATER,
      findings: { code: 2 },
      severity: { minor: 1, other: 1 },
    },
  ],
  open: [{ text: "Is it read twice?", raised: "at the plan", ref: "plan.md#3-open", resolved: false }],
  branch: "feat/issue-1-reader",
  detail: "The reader is being written.",
  units: { done: 1, total: 2 },
  event: { name: "stage-started", at: AT, note: "S1" },
};

const NAMED = { ref: "main", sha: "0123456789abcdef0123456789abcdef01234567", date: "2031-02-28" };
const TOGETHER = { pr: 4, merge: "89abcdef0123456789abcdef0123456789abcdef", into: "main", landedWith: [3] };
const RELATED = { issue: "o/other#7", title: "The files", board: "../7-files/dashboard.html" };
const STATEMENT = {
  text: "Read a file `once`.",
  state: "amended",
  ref: "plan.md#21-the-reader",
  label: "§2.1",
  refNumber: { ref: "plan.md#21-the-reader", label: "§2.1", from: "heading" },
  excerpt: { ref: "plan.md#21-the-reader", heading: "2.1 The reader", paragraph: "It reads a file once." },
};

/**
 * An issue's board that holds every field of the header, Design, Timeline and the run, but those of a visit, of a unit
 * and of a unit's mirror.
 */
const ISSUE_BOARD = {
  schema: "plan-board/1",
  repo: "o/r",
  issue: 1,
  slug: "1-reader",
  folder: "docs/plans/1-reader",
  kind: "issue",
  status: "building",
  title: "A file is read once",
  issueTitle: "Files are read twice",
  function: "Reads each file once.",
  branch: "feat/issue-1-reader",
  sized: AT,
  parent: RELATED,
  fixOf: RELATED,
  baseline: NAMED,
  asBuilt: {
    ...NAMED,
    ...TOGETHER,
    at: LATER,
    version: "1.2.0",
    commits: [{ sha: "89abcde", at: LATER, step: "implementation" }],
    approx: [{ step: "plan", visit: 1, since: AT, ended: LATER, source: "the commits" }],
  },
  systems: [
    {
      slug: "reading",
      name: "Reading",
      top: "Files",
      slot: 2,
      status: "archived",
      board: "docs/dashboards/reading/index.html",
      page: "docs/dashboards/reading/page.html",
    },
  ],
  links: { boards: { reading: "docs/dashboards/reading/index.html" }, pages: { reading: "docs/reading.html" } },
  issueBoards: { 7: "../7-files/dashboard.html" },
  milestones: [{ column: "gap", label: "The cause found", date: AT, ref: "research/how-many.md", note: "Read." }],
  trail: [{ date: "2031-02-28", label: "Issue filed", ref: "#1" }],
  documents: [{ label: "The plan", path: "plan.md" }],
  rows: [
    {
      id: "reader",
      group: "Code",
      name: "The `reader`",
      system: "reading",
      where: "`files/reader`",
      gap: {
        kind: "bug",
        summary: "It reads twice.",
        detail: "Once for its size.",
        evidence: ["`reader.js` opens the file twice."],
        source: "plan.md#1-the-gap",
        link: "research/how-many.md",
      },
      options: [
        {
          id: "once",
          name: "Read once",
          signature: "read(path)",
          summary: "One pass.",
          verdict: "deferred",
          chosen: true,
          why: "It is less work.",
          wins: "Files were small.",
          source: "plan.md#2-options",
          link: "research/how-many.md",
        },
      ],
      verdict: {
        kind: "build",
        list: "numbered",
        statements: [STATEMENT],
        summary: "Read once.",
        defense: "One pass is enough.",
        steps: [
          { id: "1", what: "Take the size", files: ["src/reader.js"], check: "The test", link: "plan.md#22-size" },
        ],
        tests: ["A file is opened once."],
        risks: ["A file grows."],
        leaves: ["The writer."],
        source: "plan.md#2-the-verdict",
        link: "plan.md#21-the-reader",
      },
      asBuilt: {
        state: "amended",
        statements: [STATEMENT],
        summary: "Reads once.",
        changes: [
          {
            what: "Keeps the size",
            why: "It is asked again.",
            when: "2031-03-01",
            ref: "final-implementation.md#size",
            link: "plan.md#22-size",
            settles: { option: "once", verdict: "accepted" },
          },
        ],
        files: ["src/reader.js"],
        tests: "One case.",
        commits: ["89abcde"],
        verified: "By its test.",
        issue: 9,
        into: "main",
        pr: 4,
        merge: "89abcdef0123456789abcdef0123456789abcdef",
        link: "final-implementation.md",
      },
    },
  ],
  wip: {
    ...FACTS,
    step: "implementation",
    resume: "qa",
    last: "branch",
    since: AT,
    updated: LATER,
    steps: ["plan", "branch", "implementation", "qa"],
    current: ["reader.built"],
    next: "The review",
    waitingOn: "Which one?",
    qaMax: 3,
    blockers: {
      waitsOn: [
        {
          issue: 5,
          repo: "o/other",
          state: "CLOSED",
          stateReason: "COMPLETED",
          build: "clear",
          locality: "local-organization",
          via: "the parent",
          why: "It holds the form.",
        },
      ],
      blocks: [{ issue: 6, repo: "o/other", state: "OPEN", stateReason: "REOPENED", hold: "blocks" }],
    },
    waits: [{ step: "plan", since: AT, ended: LATER }],
    outages: [{ step: "plan", since: AT, ended: LATER }],
    landing: { pr: 4, merge: "89abcde", version: "1.2.0", date: "2031-03-02" },
    line: { name: "files", into: "main" },
  },
};

/**
 * A tracking issue's board that holds, of the fields of the header, Design, Timeline and the run, every one of a
 * visit, of a unit and, in its unit's live, of a mirror.
 */
const TRACKING_BOARD = {
  schema: "plan-board/1",
  repo: "o/r",
  issue: 1,
  folder: "docs/plans/1-files",
  kind: "tracking",
  spans: "two repositories",
  closed: { at: LATER },
  foundation: { considered: true },
  wip: {
    history: {
      plan: [
        { ...FACTS, since: AT, ended: LATER, endedBy: "plan-accepted", to: "branch", held: true, outage: "Lost." },
      ],
    },
  },
  rows: [
    {
      id: "reader",
      unit: {
        n: 1,
        slug: "reader",
        issue: "o/other#2",
        blockedBy: [{ unit: 2 }],
        versions: "1.1.0 → 1.2.0",
        branch: "feat/issue-2-reader",
        folder: "2-reader",
        board: "2-reader/dashboard.html",
        live: {
          status: "building",
          verdicts: { written: 1, total: 2 },
          deviations: 1,
          rowNames: { cache: "The cache" },
          recon: {
            plan: {
              ended: LATER,
              sized: AT,
              trail: [{ date: AT, label: "Plan written", ref: "plan.md" }],
              milestones: [{ column: "verdict", label: "Decided", date: AT, ref: "plan.md", note: "All." }],
              planStages: [PLAN_STAGE],
              archStages: [PLAN_STAGE],
            },
          },
        },
        landing: TOGETHER,
        prior: "in-progress",
        reading: {
          unread: false,
          status: "building",
          step: "plan",
          board: "../2-reader/dashboard.html",
          asOf: LATER,
          chain: { landed: 1, total: 3, started: true },
        },
        needs: [{ from: "o/other#5", artifact: "files", version: "1.1.0", out: true }],
        after: [5],
        dump: {
          merge: "89abcde",
          dumps: 2,
          changed: true,
          lines: [10, 14],
          classes: [1, 2],
          members: [4, 6],
          added: { classes: 1, members: 3 },
          removed: { classes: 0, members: 1 },
        },
      },
    },
    { id: "writer", unit: { n: 2, slug: "writer", blockedBy: [] } },
  ],
};
//endregion

//region Data that holds every field of the other Tabs
const EFFECT = { system: "files", summary: "It reads `once`.", link: "impact.md#1-who", compat: "notable" };
const LINES = { files: 3, add: 40, del: 2 };
const TEST_CLASS = {
  class: "files.read.OnceTest",
  module: "files",
  path: "files/src/test/read/OnceTest.txt",
  stage: "S1",
  testSet: "gating",
  testLevel: 1,
  tests: 3,
  rows: ["reader"],
  result: { state: "passed", passed: 1, failed: 1, skipped: 1, pass: 2, at: LATER, note: "Run `again`." },
};
const TESTS = {
  added: [TEST_CLASS],
  amended: [{ ...TEST_CLASS, class: "files.read.TwiceTest" }],
  relevant: [{ ...TEST_CLASS, class: "files.read.AgainTest" }],
  other: { byModule: { files: { gating: 3, component: { classes: 2, tests: 9 } } } },
};
const RELEASE = {
  bump: "feat",
  version: "files 1.2.0",
  note: "One release.",
  unreleased: true,
  nothingPublished: true,
  rides: "1.2.0",
  first: "files 1.0.0",
};
const IMPACT_CHANGE = {
  what: "A caller more",
  why: "It was found late",
  when: "Stage S1",
  ref: "PR #4",
  system: "files",
  entry: "downstream.0",
  unit: "reader",
  none: true,
};
const MOVE = { path: "other/api/other.api", classes: 1, members: ["Other public fun read ()V"] };
const ABI_DUMP = {
  path: "files/api/files.api",
  changed: true,
  before: { lines: 10, classes: 2, members: 8 },
  after: { lines: 14, classes: 3, members: 11 },
  classes: { added: ["Reader"], removed: ["Old"] },
  members: { added: 4, removed: ["Old public fun read ()V"] },
  addedKinds: { interface: 1 },
  seams: [
    {
      name: "Reader",
      kind: "interface",
      members: 2,
      implementations: [{ name: "Reader.Plain", nested: true, isNew: true }],
      takenBy: ["Files.read"],
      returnedBy: ["Files.reader"],
    },
  ],
  moved: { in: [MOVE], out: [MOVE] },
};
const IMPACT = {
  basis: "as-built",
  summary: "A file is read `once`.",
  none: "Nobody else reads it.",
  source: "impact.md",
  link: "impact.md#1-who",
  release: RELEASE,
  downstream: [{ ...EFFECT, who: "Callers", kind: "consumer", effect: "behaviour" }],
  adaptation: [{ ...EFFECT, who: "Callers", need: "required" }],
  api: [{ ...EFFECT, surface: "`Files.read`", change: "changed", tier: "stable-core", extendTier: "closed" }],
  conversion: [{ what: "Call `read` once.", link: "impact.md#4-moving", compat: "breaking" }],
  changes: [IMPACT_CHANGE],
  dump: { computed: { base: "0123456", merge: "89abcde" }, dumps: [ABI_DUMP] },
};
const FOLDER = { ...LINES, path: "files/", kinds: { code: 42 }, system: "files", systems: 1 };
const FOOTPRINT = {
  computed: { base: "0123456", merge: "89abcde" },
  totals: { ...LINES, byKind: { code: LINES } },
  tree: [{ ...FOLDER, children: [{ ...FOLDER, path: "files/src/", children: [] }] }],
  largest: [{ path: "files/src/read.txt", add: 30, del: 2, bin: true, kind: "code", system: "files" }],
  rest: LINES,
};
const SMALL = {
  schema: "plan-board/1",
  repo: "o/r",
  issue: 1,
  status: "built",
  systems: [{ slug: "files", name: "Files", slot: 1 }],
};

/** An issue's board that holds every field of the other Tabs once, and little else. */
const ISSUE_TABS = {
  ...SMALL,
  folder: "docs/plans/1-reader",
  kind: "issue",
  asBuilt: { ...NAMED, ...TOGETHER, footprint: FOOTPRINT },
  links: {
    repoBoard: "../../dashboards/index.html",
    repoPage: "../../dashboards/page.html",
    workBoard: "../index.html",
  },
  documents: [{ label: "What it asks", path: "impact.md", note: "Who sees `it`." }],
  trail: [{ date: AT, label: "The gaps named", column: "gap" }],
  roadmap: {
    issue: 9,
    title: "Files",
    asOf: LATER,
    items: [
      {
        issue: 1,
        repo: "o/other",
        title: "Read once",
        state: "closed",
        stateReason: "not planned",
        ref: "../roadmap.md#1-read-once",
        section: "Read once",
      },
    ],
  },
  followUps: [{ issue: 7, repo: "o/other", title: "Read less", note: "Later.", name: "read-less" }],
  notes: { "a list": ["One line.", { what: "It was `corrected`.", when: LATER }], "a text": "One line." },
  rows: [{ id: "reader", name: "The reader", system: "files", asBuilt: { state: "as-planned" } }],
  wip: { step: "merge", stages: [{ id: "S1", name: "The reader", state: "done", rows: ["reader"] }] },
  impact: IMPACT,
  tests: TESTS,
};

const RUN_RECORD = {
  visits: [{ step: "plan", label: "Plan", family: "planning", shade: 100, from: AT, to: LATER, ms: 3_600_000 }],
  untimed: 1,
  rows: 2,
  asBuilt: { "as-planned": 1, amended: 1 },
  qa: [
    {
      pass: 1,
      verdict: "changes-requested",
      route: "on-the-spot",
      inPlace: "fixed",
      at: LATER,
      findings: { code: 1 },
      severity: { minor: 1 },
    },
  ],
  merged: LATER,
};
const UNIT_DUMP = {
  merge: "89abcde",
  dumps: 1,
  changed: true,
  lines: [10, 14],
  classes: [2, 3],
  members: [8, 11],
  added: { classes: 2, members: 4 },
  removed: { classes: 1, members: 1 },
};

/** A tracking issue's board that holds every field of the other Tabs that a unit has, once, and little else. */
const TRACKING_TABS = {
  ...SMALL,
  folder: "docs/plans/1-files",
  kind: "tracking",
  rows: [
    {
      id: "reader",
      name: "The reader",
      system: "files",
      asBuilt: { state: "landed" },
      unit: {
        n: 1,
        issue: 2,
        landing: { pr: 4, merge: "89abcde" },
        run: RUN_RECORD,
        runs: [{ issue: 3, run: { merged: LATER } }],
        tests: { added: [{ class: "files.read.OnceTest", rows: ["reader"] }], rowNames: { reader: "The reader" } },
        dates: { created: "2031-02-27", landed: "2031-03-01" },
        dump: UNIT_DUMP,
      },
    },
    {
      id: "writer",
      name: "The writer",
      unit: {
        n: 2,
        issue: "o/other#5",
        blockedBy: [2],
        reading: {
          status: "landed",
          asOf: LATER,
          created: "2031-02-27",
          landed: { pr: 6, merge: "0123456", date: "2031-03-01" },
        },
      },
    },
  ],
  impact: {
    units: [
      {
        ...EFFECT,
        unit: "reader",
        basis: "as-built",
        source: "2-reader/impact.md",
        release: RELEASE,
        changes: [IMPACT_CHANGE],
      },
    ],
  },
};
//endregion

/**
 * A board's tree, valid.
 * @param {object} data
 * @returns {Tree}
 */
function treeOf(data) {
  const made = planBoard.makeTree([data]);
  assert.ok(made.success, JSON.stringify(made).slice(0, 500));
  assert.deepEqual(validate(made.value), []);
  return made.value;
}

describe("src/boards/plan-board/kind.js, faults and size", () => {
  // In milliseconds, far above what each takes on the slowest machine that runs it.
  const LIMIT = 30_000;

  /**
   * What a function gives; past the limit the test fails.
   * @template T
   * @param {() => T} make
   * @returns {T}
   */
  const timed = (make) => {
    const began = performance.now();
    const made = make();
    const took = performance.now() - began;
    assert.ok(took < LIMIT, `it took ${Math.round(took)} ms`);
    return made;
  };

  it("gives a valid document or problems for data damaged at any place", () => {
    const placed = (/** @type {readonly object[]} */ boards) =>
      boards.flatMap((data) => {
        treeOf(data);
        return placesOf(data).map((path) => /** @type {const} */ ([data, path]));
      });
    const [standing, others] = [placed([ISSUE_BOARD, TRACKING_BOARD]), placed([ISSUE_TABS, TRACKING_TABS])];
    // Fewer places than the boards were written with would mean that the walk misses some, or that a field is gone.
    assert.ok(standing.length >= 697, `${standing.length} places`);
    assert.ok(others.length >= 418, `${others.length} places of the other Tabs`);
    const damages = [...standing, ...others];
    let trees = 0;
    let refusals = 0;
    for (const [data, path] of damages) {
      const damaged = [
        changed(data, path, (holder, name) => {
          if (Array.isArray(holder)) {
            holder.splice(Number(name), 1);
          } else {
            delete holder[name];
          }
        }),
        ...ODD.map((odd) =>
          changed(data, path, (holder, name) => {
            holder[name] = odd;
          }),
        ),
        // An entry of a list a second time, at its end: drawn once, or refused.
        ...(typeof path.at(-1) === "number"
          ? [
              changed(data, path, (holder, name) => {
                if (Array.isArray(holder)) {
                  holder.push(structuredClone(holder[Number(name)]));
                }
              }),
            ]
          : []),
      ];
      damaged.forEach((document, index) => {
        const where = `/${path.join("/")}, change ${index}`;
        const made = planBoard.makeTree([document]);
        if (made.success) {
          trees += 1;
          assert.deepEqual(validate(made.value), [], where);
        } else {
          refusals += 1;
          assert.ok(made.problems.length > 0, where);
          for (const { rule, at } of made.problems) {
            assert.ok(rule !== undefined && RULES.has(rule), `${where}: the rule ${rule}`);
            assert.ok(leads(document, at), `${where}: ${rule} at ${at}`);
          }
        }
      });
    }
    assert.ok(trees > 0 && refusals > 0, `${trees} trees, ${refusals} refusals`);
  });

  /**
   * A list of as many items as count says, each made from its number, from 1.
   * @template T
   * @param {number} count
   * @param {(number: number) => T} make
   * @returns {readonly T[]}
   */
  const each = (count, make) => Array.from({ length: count }, (_, index) => make(index + 1));
  const start = Date.UTC(2030, 0, 1);
  // 3,600,000 milliseconds are an hour. A stamp is written to the whole second.
  const stamp = (/** @type {number} */ hour) => new Date(start + hour * 3_600_000).toISOString().replace(".000Z", "Z");
  const board = { schema: "plan-board/1", repo: "o/r", issue: 1, folder: "docs/plans/1-a" };

  it("makes an issue board of 200 Rows in a stated time", () => {
    const rows = each(200, (row) => ({
      id: `row-${row}`,
      name: `Row ${row}`,
      group: `Group ${Math.ceil(row / 20)}`,
      gap: { kind: "missing", summary: "It is not there." },
      options: each(5, (option) => ({
        id: `option-${option}`,
        name: `Option ${option}`,
        verdict: option === 1 ? "accepted" : "declined",
        why: "It is less work.",
      })),
      verdict: {
        kind: "build",
        statements: each(5, (statement) => ({
          text: `Build part ${statement} of \`row-${row}\`.`,
          ref: `plan.md#${row}${statement}-part`,
          excerpt: { ref: `plan.md#${row}${statement}-part`, heading: `${row}.${statement} Part`, paragraph: "It is." },
        })),
      },
    }));
    // An entry for each Row, each option and each section cited.
    assert.equal(timed(() => treeOf({ ...board, status: "planned", rows })).inspector?.length, 200 + 1000 + 1000);
  });

  it("makes a tracking board of 100 units in a stated time", () => {
    const steps = ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation"];
    const rows = each(100, (n) => ({
      id: `unit-${n}`,
      name: `Unit ${n}`,
      unit: {
        n,
        issue: n + 1,
        folder: `${n + 1}-unit`,
        board: `${n + 1}-unit/dashboard.html`,
        blockedBy: n === 1 ? [] : [n],
        live: {
          ...FACTS,
          status: "building",
          step: "document",
          since: stamp(n + steps.length),
          updated: stamp(n + steps.length + 1),
          history: Object.fromEntries(
            steps.map((step, index) => [step, [{ ...FACTS, since: stamp(n + index), ended: stamp(n + index + 1) }]]),
          ),
        },
      },
    }));
    const tree = timed(() => treeOf({ ...board, kind: "tracking", status: "building", rows }));
    //language=RegExp
    assert.equal(tree.inspector?.filter(({ subject }) => /^o\/r#\d+$/u.test(subject)).length, 100);
  });

  it("makes a run of 1,000 visits in a stated time", () => {
    const steps = ["plan", "implementation", "qa", "remediation"];
    const history = Object.fromEntries(
      steps.map((step, index) => [
        step,
        each(250, (visit) => {
          const hour = visit * steps.length + index;
          return { since: stamp(hour), ended: stamp(hour + 1), detail: "One more visit." };
        }),
      ]),
    );
    // The last visit, a remediation, is from hour 1003 to hour 1004.
    const wip = { step: "document", since: stamp(1004), updated: stamp(1005), history };
    const tree = timed(() => treeOf({ ...board, status: "building", wip }));
    const text = JSON.stringify(tree);
    assert.ok(text.includes(`"tile/timeline/bar/remediation/${stamp(1003)}"`));
  });

  it("makes wide and deep substages in a stated time", () => {
    /** @typedef {{ readonly id: string; readonly state: string; readonly steps: readonly Substage[] }} Substage */
    /** @type {(wide: number, deep: number) => readonly Substage[]} */
    const below = (wide, deep) =>
      deep === 0 ? [] : each(wide, (number) => ({ id: `s${number}`, state: "done", steps: below(wide, deep - 1) }));
    // Substages nest 32 levels deep at most.
    const stages = [
      { id: "wide", state: "current", steps: below(8, 4) },
      { id: "deep", state: "todo", steps: below(1, 32) },
    ];
    const wip = { step: "implementation", since: stamp(1), updated: stamp(2), stages };
    const text = JSON.stringify(timed(() => treeOf({ ...board, status: "building", wip })));
    assert.ok(text.includes("/stage/wide/steps/step/s8/step/s8/step/s8/step/s8"), "the widest");
    assert.ok(text.includes(`/stage/deep/steps${"/step/s1".repeat(32)}`), "the deepest");
  });

  /**
   * The text of the element of a key in a tree.
   * @param {unknown} value
   * @param {string} key
   * @returns {string | undefined}  undefined where no element has the key, or the element no text
   */
  const textAt = (value, key) => {
    if (typeof value !== "object" || value === null) {
      return undefined;
    }
    if ("key" in value && value.key === key) {
      return "text" in value && typeof value.text === "string" ? value.text : undefined;
    }
    for (const held of Object.values(value)) {
      const found = textAt(held, key);
      if (found !== undefined) {
        return found;
      }
    }
    return undefined;
  };

  it("makes an issue's board of 1,000 test classes and 40 stages by 200 Rows in a stated time", () => {
    const rows = each(200, (row) => ({
      id: `row-${row}`,
      name: `Row ${row}`,
      group: "Code",
      verdict: { kind: "build" },
      asBuilt: { state: "as-planned" },
    }));
    const stages = each(40, (stage) => ({
      id: `S${stage}`,
      name: `Stage ${stage}`,
      state: "done",
      rows: rows.map(({ id }) => id),
    }));
    // Each class names two Rows, so that each Row is named by ten classes.
    const added = each(1000, (n) => ({
      class: `files.read.C${n}Test`,
      module: "files",
      testSet: "gating",
      tests: 3,
      rows: [`row-${((n - 1) % 200) + 1}`, `row-${((n + 6) % 200) + 1}`],
      result: { state: "passed", passed: 3 },
    }));
    const data = { ...board, kind: "issue", status: "built", rows, wip: { step: "merge", stages }, tests: { added } };
    const tree = timed(() => treeOf(data));
    assert.equal(textAt(tree.tabs, "how-built/facts/size"), "40 stages × 200 Rows");
    assert.equal(textAt(tree.tabs, "tests/by-row/facts/classes"), "1000 classes recorded · 1000 linked to a Row");
    assert.equal(textAt(tree.tabs, "tests/by-row/row/row-200/end/words"), "10 classes");
  });

  it("draws the lines of 5,000 folders in a stated time", () => {
    /** @typedef {{ readonly path: string; readonly files: number; readonly children?: readonly Counted[] }} Counted */
    /**
     * The folders below a path, level by level: as many at each level as its number says, each holding one line
     * of code for each folder at the last level below it.
     * @type {(path: string, wide: readonly number[]) => readonly Counted[]}
     */
    const below = (path, [count = 0, ...deeper]) =>
      each(count, (n) => {
        const files = deeper.reduce((product, next) => product * next, 1);
        const folder = { path: `${path}d${n}/`, files, add: files, del: 0, kinds: { code: files } };
        return deeper.length === 0 ? folder : { ...folder, children: below(folder.path, deeper) };
      });
    // Four levels: 10 folders, 100, 1,000 and 5,000, a file in each of the last.
    const tree = below("", [10, 10, 10, 5]);
    const lines = { files: 5000, add: 5000, del: 0 };
    const footprint = {
      computed: { base: "0123456", merge: "89abcde" },
      totals: { ...lines, byKind: { code: lines } },
      tree,
      largest: each(50, (n) => ({ path: `d1/d1/d1/d1/file-${n}.txt`, add: 1, del: 0, kind: "code" })),
      rest: { files: 4950, add: 4950, del: 0 },
    };
    // Each Row's evidence names a file of one of the ten folders at the top, so ten Rows reach every folder below it.
    const rows = each(100, (row) => ({
      id: `row-${row}`,
      name: `Row ${row}`,
      gap: {
        kind: "missing",
        summary: "It is not there.",
        evidence: [`d${(row % 10) + 1}/read.txt:4`],
      },
      asBuilt: { state: "as-planned" },
    }));
    const asBuilt = { ref: "main", sha: "89abcde", date: "2030-01-02", footprint };
    const drawn = timed(() => treeOf({ ...board, kind: "issue", status: "built", rows, asBuilt }));
    assert.equal(textAt(drawn.tabs, "how-built/lines/facts/files"), "5000 files changed");
    assert.equal(
      textAt(drawn.tabs, "how-built/lines/without/folder/d10%002Fd10%002Fd10%002Fd5%002F/chip"),
      "d10/d10/d10/d5/",
    );
  });

  it("makes a tracking board of 100 units with a run, tests and a dump each in a stated time", () => {
    // Each unit waits on the one before it, a chain of 99 waits, and every fourth on the one before that too, so that
    // the ways through the waits double 25 times. A unit's run begins a day after the one before.
    const rows = each(100, (n) => ({
      id: `unit-${n}`,
      name: `Unit ${n}`,
      asBuilt: { state: "landed" },
      unit: {
        n,
        issue: n + 1,
        blockedBy: n === 1 ? [] : n % 4 === 0 ? [n, n - 1] : [n],
        landing: { pr: 500 + n, merge: "89abcde" },
        run: {
          visits: each(12, (visit) => ({
            step: "plan",
            label: "Plan",
            family: "planning",
            shade: 100,
            from: stamp(n * 24 + visit),
            to: stamp(n * 24 + visit + 1),
          })),
          rows: 5,
          qa: [{ pass: 1, verdict: "approved" }],
          merged: stamp(n * 24 + 20),
        },
        dates: { created: "2030-01-01", landed: stamp(n * 24 + 20).slice(0, 10) },
        tests: {
          added: each(10, (test) => ({
            class: `files.U${n}C${test}Test`,
            module: "files",
            testSet: "gating",
            rows: ["x"],
          })),
          rowNames: { x: "X" },
        },
        dump: {
          merge: "89abcde",
          dumps: 1,
          changed: true,
          lines: [n, n + 2],
          classes: [n, n + 1],
          members: [n, n + 3],
          added: { classes: 1, members: 3 },
          removed: { classes: 0, members: 0 },
        },
      },
    }));
    const tree = timed(() => treeOf({ ...board, kind: "tracking", status: "building", rows }));
    assert.equal(
      textAt(tree.inspector, "about/row/unit-1/waits/words"),
      "99 units wait on it, directly or through others; the longest chain is 99 waits.",
    );
    assert.equal(textAt(tree.tabs, "tab/tests/added"), "Added 1000");
    assert.equal(
      textAt(tree.tabs, "record/lede"),
      "100 landed runs, a Row each: grouped by the issue each is part of, in the order they landed.",
    );
  });
});
