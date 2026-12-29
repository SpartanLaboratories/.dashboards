// Holds src/boards/plan-board/tiles.js: the five KPI Tiles, each its figure, its caption, its bar with the bar's Legend
// and its Tracer, or why it has none.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { kpiTiles, resultOf } from "../../../../src/boards/plan-board/tiles.js";
import { timelineOf, tracingsOf } from "../../../../src/boards/plan-board/timeline.js";
import { at, elementsOf, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/**
 * A Tile of a board.
 * @param {string} name
 * @param {object} [fields]  the board's
 */
function tileIn(name, fields = {}) {
  const board = boardOf(fields);
  const tracings = tracingsOf(timelineOf(board.model, board.standing), board.model.tracking);
  const tile = kpiTiles(board, tracings).find(({ key }) => key === `tile/${name}`);
  assert.ok(tile?.kind === "Tile");
  return tile;
}

/**
 * An element of a Tile by the end of its key.
 * @param {BoardElement} tile
 * @param {string} end
 */
const partOf = (tile, end) => elementsOf(tile).find(({ key }) => key === `${tile.key}/${end}`);

/** @param {string} name @param {object} [fields] */
function said(name, fields) {
  const tile = tileIn(name, fields);
  const note = partOf(tile, "note");
  return [tile.text, tile.figure, note?.kind === "Text" ? note.text : undefined];
}

/** @param {BoardElement} tile */
function barOf(tile) {
  const bar = partOf(tile, "bar");
  assert.ok(bar?.kind === "ShareBar");
  return bar.parts.map(({ key, text, tone, value }) => [key.slice(`${bar.key}/`.length), value, text, tone]);
}

describe("src/boards/plan-board/tiles.js", () => {
  it("draws the five Tiles in their order", () => {
    const board = boardOf();
    assert.deepEqual(
      kpiTiles(board, []).map(({ key }) => key),
      ["tile/rows", "tile/options", "tile/verdicts", "tile/built", "tile/reviews"],
    );
  });

  it("counts Rows and their groups", () => {
    assert.deepEqual(said("rows"), ["Rows", "0", "no Rows yet"]);
    assert.deepEqual(said("rows", { kind: "tracking" }), ["Units", "0", "no units yet"]);
    assert.equal(partOf(tileIn("rows"), "bar"), undefined);
    assert.equal(partOf(tileIn("rows"), "legend"), undefined);
    assert.deepEqual(said("rows", { rows: [{ id: "a" }] }), ["Rows", "1", undefined]);
    assert.deepEqual(said("rows", { rows: [{ id: "a", group: "Code" }] }), ["Rows", "1", "1 group: Code"]);
    const systems = [
      { slug: "core", name: "Core", slot: 2 },
      { slug: "edge", name: "Edge", slot: 1 },
    ];
    const rows = [
      { id: "a", group: "Tests", system: "core" },
      { id: "b", group: "Code", system: "core" },
      { id: "c", group: "Code", system: "edge" },
      { id: "d", group: "Code" },
      { id: "e" },
    ];
    assert.deepEqual(said("rows", { systems, rows }), ["Rows", "5", "2 groups: Code, Tests"]);
    const tile = tileIn("rows", { systems, rows });
    assert.deepEqual(barOf(tile), [
      ["group/Code/system-1", 1, "Code: 1 · Edge", "system-1"],
      ["group/Code/system-2", 1, "Code: 1 · Core", "system-2"],
      ["group/Code/neutral", 1, "Code: 1 · no system colour", undefined],
      ["group/Tests/system-2", 1, "Tests: 1 · Core", "system-2"],
      ["none/neutral", 1, "Rows: 1 · no system colour", undefined],
    ]);
    assert.deepEqual(lines(partOf(tile, "legend")), ["Edge", "Core", "no system colour"]);
  });

  it("counts options by verdict and by what settled them", () => {
    assert.deepEqual(said("options"), ["Options weighed", "0", "none yet"]);
    /** @param {string} id @param {string} [verdict] */
    const option = (id, verdict) => ({ id, ...(verdict === undefined ? {} : { verdict }) });
    /** @param {string} name @param {string} [verdict] */
    const settles = (name, verdict) => ({ what: "x", settles: { option: name, ...(verdict ? { verdict } : {}) } });
    const row = {
      id: "a",
      options: [
        option("1", "accepted"),
        { ...option("2", "partial"), chosen: true },
        option("3", "deferred"),
        option("4", "declined"),
        option("5"),
        option("6", "deferred"),
        option("7", "deferred"),
        option("8", "deferred"),
      ],
      asBuilt: { changes: [settles("1", "declined"), settles("6"), settles("7", "partial"), settles("8", "declined")] },
    };
    assert.deepEqual(said("options", { rows: [row] }), [
      "Options weighed",
      "8",
      "1 accepted · 1 partial · 4 deferred · 2 declined",
    ]);
    const tile = tileIn("options", { rows: [row] });
    assert.deepEqual(barOf(tile), [
      ["accepted", 1, "✓ accepted", "good"],
      ["partial", 1, "◐ partial", "warning"],
      ["deferred", 1, "◌ deferred, open", "warning"],
      ["declined", 2, "✕ declined", "critical"],
      ["settled-accepted", 1, "✓ deferred → accepted", "good"],
      ["settled-partial", 1, "◐ deferred → partial", "warning"],
      ["settled-declined", 1, "✕ deferred → declined", "critical"],
    ]);
    const sample = partOf(tile, "legend/deferred/sample");
    assert.equal(sample?.state, "planned");
  });

  it("counts verdicts", () => {
    const build = { id: "a", verdict: { summary: "Do it." } };
    const leave = { id: "b", verdict: { kind: "leave", summary: "Leave it." } };
    assert.deepEqual(said("verdicts"), ["Verdicts", "0", "none written yet"]);
    assert.deepEqual(said("verdicts", { rows: [{ id: "a" }, { id: "b" }] }), [
      "Verdicts",
      "0",
      "of 2 · none written yet",
    ]);
    assert.deepEqual(said("verdicts", { rows: [build, { id: "c" }] }), [
      "Verdicts",
      "1",
      "build · 0 left for later · 1 not yet written",
    ]);
    assert.deepEqual(said("verdicts", { rows: [build, leave] }), ["Verdicts", "1", "build · 1 left for later"]);
    assert.deepEqual(barOf(tileIn("verdicts", { rows: [build, leave, { id: "c" }] })), [
      ["build", 1, "build", "strong-neutral"],
      ["leave", 1, "left for later", undefined],
      ["open", 1, "not yet written", undefined],
    ]);
  });

  it("counts what is built", () => {
    assert.deepEqual(said("built"), ["As built", "0 / 0", "Rows built"]);
    const states = ["as-planned", "amended", "deviated", "dropped", "deferred", "in-progress", "pending"];
    const rows = [
      ...states.map((state) => ({ id: state, asBuilt: { state, changes: [{ what: "x" }] } })),
      { id: "later", verdict: { kind: "leave", summary: "Leave it." } },
    ];
    assert.deepEqual(said("built", { rows }), [
      "As built",
      "3 / 5",
      "Rows built · 1 as planned · 1 amended · 1 deviated · 1 dropped · 1 in progress · 1 deferred · 1 pending · " +
        "1 left for later · 7 changes",
    ]);
    assert.deepEqual(barOf(tileIn("built", { rows })).at(-1), ["left", 1, "left for later", undefined]);
    /** @param {string} state */
    const sample = (state) => partOf(tileIn("built", { rows }), `legend/${state}/sample`)?.state;
    assert.deepEqual([sample("pending"), sample("amended")], ["planned", undefined]);
    assert.deepEqual(said("built", { rows: [{ id: "a", asBuilt: { state: "landed" } }] }), [
      "As built",
      "0 / 1",
      "Rows built · 1 landed",
    ]);
    const units = [
      { id: "a", unit: { n: 1 }, asBuilt: { state: "landed", changes: [{ what: "x" }] } },
      { id: "b", unit: { n: 2 }, asBuilt: { state: "complete" } },
      { id: "c", unit: { n: 3 } },
    ];
    assert.deepEqual(said("built", { kind: "tracking", rows: units }), [
      "As built",
      "1 / 3",
      "units landed · 1 landed · 1 complete · 1 pending · 1 change",
    ]);
  });

  it("counts reviews", () => {
    assert.deepEqual(said("reviews"), ["Quality Reviews", "0", "no Quality Review yet"]);
    assert.deepEqual(said("reviews", { wip: { step: "plan", qaMax: 2 } }), [
      "Quality Reviews",
      "0",
      "of at most 2 · no Quality Review yet",
    ]);
    /** @param {object} [wip] */
    const slots = (wip) => {
      const bar = partOf(tileIn("reviews", wip && { wip }), "bar");
      return bar?.kind === "SlotBar" ? bar.max : undefined;
    };
    assert.deepEqual([slots(), slots({ qaMax: 2 })], [3, 2]);
    assert.deepEqual(lines(partOf(tileIn("reviews"), "legend")), ["a review not used"]);
    const qa = [
      { pass: 1, verdict: "changes-requested", severity: { minor: 1, other: 2 } },
      { pass: 2, verdict: "changes-requested", severity: { minor: 5 } },
      { pass: 3, verdict: "changes-requested", route: "on-the-spot" },
      { pass: 4, verdict: "approved", findings: { code: 0 } },
      { pass: 5, verdict: "changes-requested" },
      { pass: 6, verdict: "changes-requested", severity: { minor: 1, other: 0 } },
      { pass: 7, verdict: "running", findings: { code: 1 } },
    ];
    const tile = tileIn("reviews", { wip: { step: "qa", qa } });
    assert.equal(tile.figure, "7");
    const bar = partOf(tile, "bar");
    assert.ok(bar?.kind === "SlotBar");
    assert.equal(bar.max, 7);
    assert.deepEqual(bar.slots, [
      { key: "tile/reviews/bar/1", text: "Quality Review 1: other findings", tone: "critical" },
      {
        key: "tile/reviews/bar/2",
        text: "Quality Review 2: minor findings only, or an on-the-spot fix",
        tone: "warning",
      },
      {
        key: "tile/reviews/bar/3",
        text: "Quality Review 3: minor findings only, or an on-the-spot fix",
        tone: "warning",
      },
      { key: "tile/reviews/bar/4", text: "Quality Review 4: passed", tone: "good" },
      { key: "tile/reviews/bar/5", text: "Quality Review 5: other findings", tone: "critical" },
      {
        key: "tile/reviews/bar/6",
        text: "Quality Review 6: minor findings only, or an on-the-spot fix",
        tone: "warning",
      },
      { key: "tile/reviews/bar/7", text: "Quality Review 7: running", tone: "accent" },
    ]);
    assert.deepEqual(lines(partOf(tile, "legend")), [
      "✓ passed",
      "~ minor findings only, or an on-the-spot fix",
      "✕ other findings",
      "… running",
    ]);
    assert.deepEqual(lines(tile).slice(2, 10), [
      "Quality Review 1: changes requested · 3 findings (1 minor, 2 other)",
      "Quality Review 2: changes requested · 5 findings (5 minor)",
      "Quality Review 3: changes requested · findings not recorded",
      "Quality Review 4: approved · 0 findings",
      "Quality Review 5: changes requested · findings not recorded",
      "Quality Review 6: changes requested · 1 finding (1 minor)",
      "Quality Review 7: in progress",
      "findings, pass by pass: 3 → 5 → ? → 0 → ? → 1",
    ]);
    const one = tileIn("reviews", { wip: { step: "document", qa: qa.slice(2, 4) } });
    assert.equal(wordsOf(at("tile/reviews", one)).includes("pass by pass"), false);
  });

  it("reads how a review ended by the route it is handed", () => {
    const refused = { pass: 1, verdict: "changes-requested", findings: [], severity: [] };
    /** @param {string} [route] @param {object} [more]  of the review */
    const ended = (route, more = {}) => resultOf({ ...refused, ...more }, { route, over: false });
    // Changes requested: answered on the spot, minor findings only; by any other route, or none, other findings.
    assert.deepEqual(
      ["on-the-spot", "full", "odd", undefined].map((route) => ended(route)),
      ["minor", "other", "other", "other"],
    );
    // The route is the one handed, whatever the review's own says.
    assert.equal(ended(undefined, { route: "on-the-spot" }), "other");
    assert.equal(ended("on-the-spot", { route: "full" }), "minor");
    // Findings that are all minor read so by any route.
    assert.equal(ended("full", { severity: [["minor", 2]] }), "minor");
    assert.equal(
      ended("full", {
        severity: [
          ["minor", 2],
          ["other", 1],
        ],
      }),
      "other",
    );
    // A review left running: none on a run that is over, running on one that goes on; an approved one passed.
    const running = { ...refused, verdict: "running" };
    assert.deepEqual(
      [true, false].map((over) => resultOf(running, { route: "on-the-spot", over })),
      ["none", "running"],
    );
    assert.equal(resultOf({ ...refused, verdict: "approved" }, { route: undefined, over: true }), "pass");
  });

  it("takes a review's route from the fix that answers it", () => {
    // A review with no route of its own and no finding by its severity.
    const qa = [{ pass: 1, verdict: "changes-requested" }];
    /** @param {object} wip */
    const slot = (wip) => {
      const bar = partOf(tileIn("reviews", { wip: { step: "remediation", qa, ...wip } }), "bar");
      return bar?.kind === "SlotBar" ? (bar.slots ?? []).map(({ text }) => text) : [];
    };
    assert.deepEqual(slot({ remediation: { pass: 1, route: "on-the-spot" } }), [
      "Quality Review 1: minor findings only, or an on-the-spot fix",
    ]);
    assert.deepEqual(slot({ remediation: { pass: 1, route: "full" } }), ["Quality Review 1: other findings"]);
    // With no fix, other findings.
    assert.deepEqual(slot({}), ["Quality Review 1: other findings"]);
  });

  it("shows a review that runs, that has no verdict and that is fixed in place", () => {
    /** @param {object} fields */
    const shown = (fields) => {
      const tile = tileIn("reviews", fields);
      const bar = partOf(tile, "bar");
      return [
        bar?.kind === "SlotBar" ? bar.slots?.map(({ text }) => text) : undefined,
        wordsOf(at("tile/reviews/review/1", tile)),
      ];
    };
    const running = [{ pass: 1, verdict: "running" }];
    assert.deepEqual(shown({ wip: { step: "qa", qa: running } }), [
      ["Quality Review 1: running"],
      "Quality Review 1: in progress",
    ]);
    assert.deepEqual(shown({ wip: { step: "landed", qa: running } }), [
      ["Quality Review 1: no verdict recorded"],
      "Quality Review 1: no verdict recorded",
    ]);
    assert.deepEqual(shown({ status: "abandoned", wip: { step: "qa", qa: running } })[0], [
      "Quality Review 1: no verdict recorded",
    ]);
    const fixed = [{ pass: 1, verdict: "changes-requested", route: "on-the-spot", findings: { code: 2 } }];
    assert.deepEqual(shown({ wip: { step: "landed", qa: fixed } }), [
      ["Quality Review 1: minor findings only, or an on-the-spot fix"],
      "Quality Review 1: changes requested, ✎ fixed in place · no additional review · 2 findings (2 code)",
    ]);
  });

  it("marks each Tile with its Tracer or says why none", () => {
    const history = {
      sizing: [{ since: "2026-10-01T10:00:00Z", ended: "2026-10-01T10:30:00Z" }],
      plan: [{ since: "2026-10-01", ended: "2026-10-01T12:00:00Z" }],
    };
    const fields = { wip: { step: "landed", steps: ["sizing", "x", "plan", "implementation"], history } };
    const rows = tileIn("rows", fields);
    const [mark] = rows.marks ?? [];
    assert.ok(mark?.kind === "Tracer");
    assert.equal(mark.text, "Sizing · 30 min");
    assert.equal(mark.tone, "work-planning-b");
    assert.equal(mark.to, "tile/timeline/bar/sizing/2026-10-01T10:00:00Z");
    assert.equal(partOf(rows, "tracer"), undefined);
    const verdicts = tileIn("verdicts", fields).marks?.[0];
    assert.ok(verdicts?.kind === "Tracer");
    assert.equal(verdicts.text, "Plan · —");
    assert.equal(verdicts.to.startsWith("tile/timeline/visit/plan/"), true);
    const built = tileIn("built", fields);
    assert.equal(built.marks, undefined);
    assert.equal(lines(built).at(-1), "Branch + Implementation · not recorded");
    const reviews = tileIn("reviews", { ...fields, kind: "tracking" });
    assert.equal(reviews.marks, undefined);
    assert.equal(lines(reviews).at(-1), "no step of its own: no tracer");
  });

  it("says not yet of a step still to come, and not recorded of one the run is past or has not", () => {
    const steps = ["sizing", "plan", "branch", "implementation", "qa", "landed"];
    /** @param {object} wip @param {object} [fields] @param {string} [name] */
    const none = (wip, fields = {}, name = "built") =>
      lines(tileIn(name, { wip: { steps, ...wip }, ...fields })).at(-1);
    const toCome = "Branch + Implementation · not yet";
    const gone = "Branch + Implementation · not recorded";
    // Not started, before the steps, and halted short of them: still to come.
    assert.equal(none({}, { status: "planned" }), toCome);
    assert.equal(none({ step: "plan" }), toCome);
    assert.equal(none({ step: "halted", resume: "plan" }), toCome);
    // A step the run's list holds is still to come while the run is before it: the verdicts' Plan before the run
    // starts, and the built Tile's Implementation, whose Branch the list leaves out, while the run is at Plan.
    const short = ["plan", "implementation", "qa"];
    assert.equal(none({ steps: short }, { status: "planned" }, "verdicts"), "Plan · not yet");
    assert.equal(none({ steps: short, step: "plan" }), toCome);
    // A step the run's list does not hold, before the run has started.
    assert.equal(none({}, { status: "planned" }, "options"), "Research · not recorded");
    // Past them, halted past them, and on a run that is over: none will come.
    assert.equal(none({ step: "qa" }), gone);
    assert.equal(none({ step: "halted", resume: "qa" }), gone);
    assert.equal(none({ step: "landed" }), gone);
    assert.equal(none({ step: "plan" }, { status: "built" }), gone);
    assert.equal(none({ step: "cancelled" }), gone);
    assert.equal(none({ step: "plan" }, { status: "abandoned" }), gone);
    // A step the run does not have never comes.
    assert.equal(none({ step: "plan" }, {}, "options"), "Research · not recorded");
  });
});
