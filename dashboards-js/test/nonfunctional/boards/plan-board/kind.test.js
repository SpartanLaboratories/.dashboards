// Holds the issue board's kind for data at fault and data of great size: whatever stands at any place of a board's
// data, it gives a valid tree or the data's problems and never throws; and an issue board of two hundred Rows, a
// tracking board of a hundred units, a run of a thousand visits, and wide and deep substages are each made and
// validated in seconds.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { planBoard } from "../../../../src/boards/plan-board/kind.js";
import { validate } from "../../../../src/elements/validate.js";
import { ODD, RULES, changed, leads, placesOf } from "../support.js";

/** @import { Tree } from "../../../../src/elements/types.js" */

//region Data that holds every field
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

/** An issue's board that holds every field but those of a visit, of a unit and of a unit's mirror. */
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

/** A tracking issue's board that holds every field of a visit, of a unit and, in its unit's live, of a mirror. */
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
    const damages = [ISSUE_BOARD, TRACKING_BOARD].flatMap((data) => {
      treeOf(data);
      return placesOf(data).map((path) => /** @type {const} */ ([data, path]));
    });
    // The two boards hold more than 400 places; fewer would mean that the walk misses some.
    assert.ok(damages.length > 400, `${damages.length} places`);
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
});
