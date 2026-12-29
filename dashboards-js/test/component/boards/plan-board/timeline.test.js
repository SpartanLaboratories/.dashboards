// Holds src/boards/plan-board/timeline.js: the visits of a run with their bounds, their names, their times and their
// shades, what each KPI Tile is traced to, and a time in words. Every bound is written out.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { timedWords, timelineOf, tracingsOf } from "../../../../src/boards/plan-board/timeline.js";
import { boardOf } from "./models.js";

/** @typedef {import("../../../../src/boards/plan-board/types.js").Bound} Bound */

const DAY = "2026-10-01T";
/** The first second of the tests' day. */
const FIRST = 1_790_812_800;
const STEPS = ["sizing", "plan", "implementation", "qa", "remediation", "landing"];

/** @param {string} time  such as 10:30 */
const at = (time) => `${DAY}${time}:00Z`;

/**
 * A bound in words, such as 10:30 exact.
 * @param {Bound | undefined} bound
 */
function boundWords(bound) {
  if (bound === undefined) {
    return "-";
  }
  const minutes = (bound.at - FIRST) / 60;
  const clock = [Math.floor(minutes / 60), minutes % 60].map((part) => String(part).padStart(2, "0")).join(":");
  return `${clock} ${bound.how}${bound.clamped ? " clamped" : ""}${bound.merge ? " merge" : ""}`;
}

/** @param {object} fields  the board's, as boardOf takes them */
function timed(fields) {
  const { model, standing } = boardOf(fields);
  return timelineOf(model, standing);
}

/**
 * The visits of a board: each its label, its bounds and its seconds.
 * @param {object} wip  its run, whose steps are those above where it names none
 * @param {object} [fields]
 */
const visits = (wip, fields = {}) =>
  timed({ ...fields, wip: { steps: STEPS, ...wip } }).visits.map(({ label, start, end, seconds }) => [
    label,
    boundWords(start),
    boundWords(end),
    seconds,
  ]);

describe("src/boards/plan-board/timeline.js", () => {
  it("takes a recorded visit's bounds", () => {
    const history = { sizing: [{ since: at("10:00"), ended: at("10:30") }] };
    assert.deepEqual(visits({ step: "landed", history }), [["Sizing", "10:00 exact", "10:30 exact", 1800]]);
    const byDay = { sizing: [{ since: "2026-10-01", ended: at("10:30") }] };
    assert.deepEqual(visits({ step: "landed", history: byDay }), [["Sizing", "-", "10:30 exact", undefined]]);
    const ofDay = { sizing: [{ ended: "2026-10-01" }] };
    assert.equal(timed({ wip: { step: "landed", steps: STEPS, history: ofDay } }).visits[0]?.day, FIRST / 86_400);
  });

  it("reads back a step with no visit", () => {
    const { left, visits: read } = timed({ sized: at("09:05"), wip: { step: "implementation", steps: STEPS } });
    assert.deepEqual(left, ["plan"]);
    assert.equal(read[0]?.identity, "recorded");
    assert.deepEqual(visits({ step: "implementation" }, { sized: at("09:05") })[0], [
      "Sizing",
      "-",
      "09:05 exact",
      undefined,
    ]);
    const qa = [
      { pass: 1, verdict: "changes-requested", route: "remediation", at: at("10:00") },
      { pass: 2, verdict: "approved", date: "2026-10-01" },
    ];
    assert.deepEqual(
      timed({ wip: { step: "landed", steps: ["qa", "remediation"], qa } }).visits.map(({ end, identity, label }) => [
        label,
        identity,
        boundWords(end),
      ]),
      [
        ["Quality Review 1", "pass-1", "10:00 exact"],
        ["Correction", "pass-1", "-"],
        ["Quality Review 2", "pass-2", "-"],
      ],
    );
  });

  it("runs the visit under way to the last update", () => {
    const steps = ["plan"];
    const running = timed({ wip: { steps, step: "plan", since: at("10:00"), updated: at("11:00") } }).visits;
    assert.deepEqual(visits({ steps, step: "plan", since: at("10:00"), updated: at("11:00") }), [
      ["Plan", "10:00 exact", "11:00 now", 3600],
    ]);
    assert.deepEqual([running[0]?.running, running[0]?.identity], [true, "2026-10-01T10:00:00Z"]);
    const halted = { steps, step: "halted", resume: "plan", updated: at("11:00") };
    assert.deepEqual(visits(halted), [["Plan", "-", "11:00 now", undefined]]);
    const [visit] = timed({ wip: halted }).visits;
    assert.deepEqual([visit?.running, visit?.identity], [true, "running"]);
    assert.deepEqual(visits({ steps, step: "qa", since: at("10:00"), updated: at("11:00") }), []);
  });

  it("ends a waiting visit at its question", () => {
    const wip = { steps: ["plan"], step: "halted", resume: "plan", waits: [{ since: at("10:00") }] };
    assert.deepEqual(visits(wip), [["Plan", "-", "10:00 exact", undefined]]);
    assert.equal(timed({ wip }).visits[0]?.running, false);
    const history = { plan: [{ since: at("09:00"), ended: at("10:00") }] };
    assert.deepEqual(visits({ ...wip, history }), [["Plan", "09:00 exact", "10:00 exact", 3600]]);
    const outages = [{ since: at("09:30"), ended: at("10:00") }];
    assert.deepEqual(visits({ ...wip, outages }), []);
    const stopped = { steps: ["plan"], step: "escalated", last: "plan", since: at("10:00") };
    assert.deepEqual(visits(stopped), [["Plan", "-", "10:00 exact", undefined]]);
  });

  it("draws the visit a wait cut short though an earlier wait ended as this one began", () => {
    const wip = {
      steps: ["research", "architecture", "plan"],
      step: "halted",
      resume: "plan",
      history: { research: [{ since: at("09:00"), ended: at("09:30") }] },
      waits: [{ since: at("10:00"), ended: at("10:30") }, { since: at("10:30") }],
    };
    const research = ["Research", "09:00 exact", "09:30 exact", 1800];
    assert.deepEqual(visits(wip), [research, ["Plan", "-", "10:30 exact", undefined]]);
    assert.deepEqual(visits({ ...wip, outages: [{ since: at("10:00"), ended: at("10:30") }] }), [research]);
  });

  it("numbers the review under way after those with a verdict it knows", () => {
    /** @param {object} review */
    const label = (review) => {
      const qa = [{ pass: 1, ...review }];
      return visits({ steps: ["qa"], step: "qa", since: at("09:00"), updated: at("09:30"), qa })[0]?.[0];
    };
    assert.equal(label({}), "Quality Review 1");
    assert.equal(label({ verdict: "odd" }), "Quality Review 1");
    assert.equal(label({ verdict: "running" }), "Quality Review 1");
    assert.equal(label({ verdict: "changes-requested" }), "Quality Review 2");
  });

  it("names the fix under way by the review it answers", () => {
    const remediation = { pass: 2, route: "re-plan-then-remediation" };
    const wip = { steps: ["remediation"], step: "remediation", since: at("09:00"), updated: at("09:30"), remediation };
    assert.deepEqual(visits(wip), [["Resolution of Quality Review 2", "09:00 exact", "09:30 now", 1800]]);
  });

  it("ends the visit under way at the last update, whatever merge the board names", () => {
    const wip = { steps: ["plan"], step: "plan", since: at("09:00"), updated: at("10:00") };
    assert.deepEqual(visits(wip, { asBuilt: { at: at("11:00") } }), [["Plan", "09:00 exact", "10:00 now", 3600]]);
  });

  it("ends a landed run, and a stopped one, at its merge", () => {
    const wip = { steps: ["landing"], history: { landing: [{ since: at("11:00") }] } };
    const merged = [["Landing", "11:00 exact", "12:00 exact merge", 3600]];
    assert.deepEqual(visits({ ...wip, step: "landed" }, { asBuilt: { at: at("12:00") } }), merged);
    assert.deepEqual(visits({ ...wip, step: "cancelled" }, { asBuilt: { at: at("12:00") } }), merged);
    assert.deepEqual(visits({ ...wip, step: "landed" }, { asBuilt: { at: at("10:00") } }), [
      ["Landing", "11:00 exact", "-", undefined],
    ]);
    assert.deepEqual(visits({ ...wip, step: "landed" }, { asBuilt: { at: at("11:00") } }), [
      ["Landing", "11:00 exact", "11:00 exact merge", 0],
    ]);
  });

  it("takes a neighbour's bound, across a wait and an outage", () => {
    const history = {
      sizing: [{ since: at("09:00") }],
      plan: [{ since: at("10:00"), ended: at("11:00") }],
    };
    const wip = { step: "landed", steps: ["sizing", "plan"], history };
    /** @param {object} fields */
    const sizing = (fields) => visits({ ...wip, ...fields })[0];
    assert.deepEqual(sizing({}), ["Sizing", "09:00 exact", "10:00 exact", 3600]);
    const gap = [{ since: at("09:30"), ended: at("10:00") }];
    assert.deepEqual(sizing({ waits: gap }), ["Sizing", "09:00 exact", "09:30 exact", 1800]);
    assert.deepEqual(sizing({ outages: gap }), ["Sizing", "09:00 exact", "09:30 exact", 1800]);
    const far = { ...wip, steps: ["sizing", "interview", "plan"] };
    assert.deepEqual(visits(far)[0], ["Sizing", "09:00 exact", "-", undefined]);
  });

  it("starts a visit once the wait that began at the end before it is over", () => {
    const history = { sizing: [{ since: at("09:00"), ended: at("09:30") }], plan: [{ ended: at("11:00") }] };
    const wip = { step: "landed", steps: ["sizing", "plan"], history };
    const gap = [{ since: at("09:30"), ended: at("10:00") }];
    const plan = ["Plan", "10:00 exact", "11:00 exact", 3600];
    assert.deepEqual(visits({ ...wip, waits: gap })[1], plan);
    assert.deepEqual(visits({ ...wip, outages: gap })[1], plan);
  });

  it("fills an approximate bound, and clamps one past a recorded time", () => {
    const wip = { step: "landed", steps: ["plan"], history: { plan: [{ ended: at("11:00") }] } };
    /** @param {string} since */
    const plan = (since) =>
      visits(wip, { asBuilt: { approx: [{ step: "plan", since: at(since), source: "arrival" }] } });
    assert.deepEqual(plan("10:00"), [["Plan", "10:00 approx", "11:00 exact", 3600]]);
    assert.deepEqual(plan("12:00"), [["Plan", "11:00 exact clamped", "11:00 exact", 0]]);
    const guess = { asBuilt: { approx: [{ step: "plan", since: at("10:00"), source: "a guess" }] } };
    assert.deepEqual(visits(wip, guess), [["Plan", "-", "11:00 exact", undefined]]);
  });

  it("holds an approximate bound between the times of its own stretch alone", () => {
    const history = { sizing: [{ since: at("10:30"), ended: at("11:00") }], plan: [{ ended: at("12:00") }] };
    const fields = { asBuilt: { approx: [{ step: "plan", since: at("10:00"), source: "arrival" }] } };
    const wip = { step: "landed", steps: ["sizing", "interview", "plan"], history };
    assert.deepEqual(visits(wip, fields)[1], ["Plan", "10:00 approx", "12:00 exact", 7200]);
    const later = { sizing: [{ since: at("09:00") }], plan: [{ since: at("10:30"), ended: at("12:00") }] };
    const ended = { asBuilt: { approx: [{ step: "sizing", ended: at("11:00"), source: "arrival" }] } };
    assert.deepEqual(visits({ ...wip, history: later }, ended)[0], ["Sizing", "09:00 exact", "11:00 approx", 7200]);
    // Two approximate bounds out of order: neither holds the other.
    const both = { sizing: [{ since: at("09:00") }], plan: [{ ended: at("12:00") }] };
    const crossed = [
      { step: "sizing", ended: at("11:00"), source: "arrival" },
      { step: "plan", since: at("10:30"), source: "arrival" },
    ];
    assert.deepEqual(visits({ ...wip, steps: ["sizing", "plan"], history: both }, { asBuilt: { approx: crossed } }), [
      ["Sizing", "09:00 exact", "11:00 approx", 7200],
      ["Plan", "10:30 approx", "12:00 exact", 5400],
    ]);
  });

  it("says a step was under way by its first commit", () => {
    const wip = { step: "landed", steps: ["plan"], history: { plan: [{ ended: at("11:00") }] } };
    const commits = [
      { step: "plan", at: at("10:45") },
      { step: "plan", at: at("10:30") },
      { step: "qa", at: at("09:00") },
    ];
    assert.deepEqual(visits(wip, { asBuilt: { commits } }), [["Plan", "10:30 by", "11:00 exact", undefined]]);
  });

  it("takes no first commit for a step of several visits", () => {
    const history = { plan: [{ ended: at("10:00") }, { since: at("10:30"), ended: at("11:00") }] };
    const commits = [{ step: "plan", at: at("09:30") }];
    assert.deepEqual(visits({ step: "landed", steps: ["plan"], history }, { asBuilt: { commits } }), [
      ["Plan · visit 1", "-", "10:00 exact", undefined],
      ["Plan · visit 2", "10:30 exact", "11:00 exact", 1800],
    ]);
  });

  it("takes no first commit from after the visit's end", () => {
    const wip = { step: "landed", steps: ["plan"], history: { plan: [{ ended: at("10:00") }] } };
    /** @param {string} time */
    const plan = (time) => visits(wip, { asBuilt: { commits: [{ step: "plan", at: at(time) }] } })[0];
    assert.deepEqual(plan("11:00"), ["Plan", "-", "10:00 exact", undefined]);
    assert.deepEqual(plan("10:00"), ["Plan", "10:00 by", "10:00 exact", undefined]);
  });

  it("puts a first commit in the place of a later approximate start alone", () => {
    /** @param {string} time @param {object} visit @param {object} [asBuilt] */
    const plan = (time, visit, asBuilt = {}) => {
      const wip = { step: "landed", steps: ["plan"], history: { plan: [{ ended: at("11:00"), ...visit }] } };
      return visits(wip, { asBuilt: { commits: [{ step: "plan", at: at(time) }], ...asBuilt } })[0];
    };
    assert.deepEqual(plan("09:00", { since: at("09:30") }), ["Plan", "09:30 exact", "11:00 exact", 5400]);
    const approx = [{ step: "plan", since: at("10:00"), source: "arrival" }];
    assert.deepEqual(plan("09:30", {}, { approx }), ["Plan", "09:30 by", "11:00 exact", undefined]);
    assert.deepEqual(plan("10:30", {}, { approx }), ["Plan", "10:00 approx", "11:00 exact", 3600]);
    assert.deepEqual(plan("10:00", {}, { approx }), ["Plan", "10:00 approx", "11:00 exact", 3600]);
  });

  it("names each visit", () => {
    /** @param {object} wip */
    const labels = (wip) => visits({ step: "landed", ...wip }).map(([label]) => label);
    assert.deepEqual(labels({ steps: ["plan"], history: { plan: [{}, {}] } }), ["Plan · visit 1", "Plan · visit 2"]);
    const review = { qa: [{ pass: 1, verdict: "approved" }] };
    assert.deepEqual(labels({ steps: ["qa"], history: { qa: [review, review] } }), [
      "Quality Review 1 · visit 1",
      "Quality Review 1 · visit 2",
    ]);
    const fix = { remediation: { pass: 2, route: "remediation" } };
    assert.deepEqual(labels({ steps: ["remediation"], history: { remediation: [fix] } }), [
      "Correction of Quality Review 2",
    ]);
    assert.deepEqual(labels({ steps: ["qa"], history: { qa: [{}] } }), ["Quality Review"]);
    const routes = ["remediation", "re-plan-then-remediation"];
    /** @param {readonly object[]} fixes @param {object} [wip] */
    const fixed = (fixes, wip) => labels({ steps: ["remediation"], history: { remediation: fixes }, ...wip });
    assert.deepEqual(fixed(routes.map((route) => ({ remediation: { route } }))), [
      "Correction · visit 1",
      "Resolution · visit 2",
    ]);
    assert.deepEqual(fixed([{}, {}]), ["Correction · visit 1", "Correction · visit 2"]);
    const qa = routes.map((route, index) => ({ pass: index + 2, verdict: "changes-requested", route }));
    assert.deepEqual(fixed([{ remediation: { pass: 2 } }], { qa }), ["Correction of Quality Review 2"]);
    const answered = routes.map((route, index) => ({ qa: [{ pass: index + 1, verdict: "changes-requested", route }] }));
    assert.deepEqual(fixed(answered), ["Correction", "Resolution of Quality Review 2"]);
  });

  it("gives no time for bounds out of order", () => {
    const wip = {
      step: "landed",
      steps: ["plan"],
      history: { plan: [{ since: at("11:00"), ended: at("10:00") }] },
    };
    const [visit] = timed({ wip }).visits;
    assert.deepEqual([visit?.seconds, visit?.disordered], [undefined, true]);
  });

  it("shades a family's steps in their order", () => {
    /** @param {readonly string[]} steps */
    const shades = (steps) => {
      const history = Object.fromEntries(steps.map((step) => [step, [{}]]));
      return timed({ wip: { step: "landed", steps, history } }).visits.map(({ shade }) => shade);
    };
    assert.deepEqual(shades(["branch"]), [50]);
    assert.deepEqual(shades(["branch", "implementation"]), [0, 100]);
    assert.deepEqual(shades(["sizing", "research", "plan"]), [0, 50, 100]);
  });

  it("traces each Tile to its steps", () => {
    const history = { sizing: [{ since: at("10:00"), ended: at("10:30") }] };
    const wip = { step: "plan", steps: ["sizing", "plan"], history };
    const [rows, , , built] = tracingsOf(timed({ wip }), false);
    assert.deepEqual(rows, {
      tile: "rows",
      steps: ["sizing", "research"],
      words: "Sizing",
      tone: "work-planning-b",
      to: "tile/timeline/bar/sizing/2026-10-01T10:00:00Z",
      seconds: 1800,
      approx: false,
      running: false,
      visits: 1,
    });
    assert.deepEqual([built?.words, built?.visits, built?.to], ["Branch + Implementation", 0, undefined]);
    const tracking = tracingsOf(timed({ kind: "tracking", wip }), true);
    assert.deepEqual(
      tracking.map(({ tile, steps }) => [tile, steps.length]),
      [
        ["rows", 2],
        ["options", 2],
        ["verdicts", 1],
        ["built", 1],
        ["reviews", 0],
      ],
    );
  });

  it("writes a time in words", () => {
    const time = { seconds: 3900, approx: false, running: false };
    assert.equal(timedWords(time), "1 h 5 min");
    assert.equal(timedWords({ ...time, approx: true }), "≈ 1 h 5 min");
    assert.equal(timedWords({ ...time, running: true }), "1 h 5 min so far");
    assert.equal(timedWords({ approx: false, running: true }), "—");
  });
});
