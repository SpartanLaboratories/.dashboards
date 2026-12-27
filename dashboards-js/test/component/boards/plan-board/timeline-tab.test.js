// Holds src/boards/plan-board/timeline-tab.js: the parts of the Tab Timeline, the note of its Tile, a line per visit
// and what the words of the lines mean.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { timelineTab } from "../../../../src/boards/plan-board/timeline-tab.js";
import { timelineOf } from "../../../../src/boards/plan-board/timeline.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

const STEPS = ["sizing", "plan", "implementation", "qa", "landing"];

/** @param {string} time  such as 10:30 */
const on = (time) => `2026-10-01T${time}:00Z`;

/** @param {object} wip @param {object} [fields] */
function tabOf(wip, fields = {}) {
  const board = boardOf({ ...fields, wip: { steps: STEPS, ...wip } });
  return timelineTab(board, timelineOf(board.model, board.standing));
}

/** @param {object} wip @param {object} [fields] */
const noteOf = (wip, fields) => wordsOf(at("tile/timeline/note", tabOf(wip, fields)));

describe("src/boards/plan-board/timeline-tab.js", () => {
  it("draws the Tab's parts", () => {
    const history = { sizing: [{ since: on("09:00"), ended: on("10:00") }] };
    const tab = tabOf({ step: "plan", since: on("10:00"), updated: on("10:30"), history });
    assert.deepEqual([tab.key, tab.text], ["tab/timeline", "Timeline"]);
    assert.deepEqual(keys(tab), ["timeline/lede", "tile/timeline", "timeline/tiles", "timeline/legend"]);
    assert.equal(
      wordsOf(at("timeline/lede", tab)),
      "The running step is open-ended: its time runs to the board's last update.",
    );
    const tile = at("tile/timeline", tab);
    assert.ok(tile.kind === "Tile");
    assert.deepEqual([tile.text, tile.figure], ["Timeline", "1 h 30 min"]);
    assert.deepEqual(keys(tile), [
      "tile/timeline/note",
      "tile/timeline/legend",
      "tile/timeline/visits",
      "tile/timeline/words",
      "tile/timeline/bar",
    ]);
    assert.equal(wordsOf(at("tile/timeline/note", tab)), "so far · 1 Oct 2026");
    assert.equal(wordsOf(at("tile/timeline/words", tab)), "as of: the step running, to the board's last update");
    assert.deepEqual(lines(at("tile/timeline/legend", tab)), ["planning: Sizing · Plan"]);
    const bar = at("tile/timeline/bar", tab);
    assert.ok(bar.kind === "Timeline");
    assert.deepEqual(bar.parts, [
      {
        key: "tile/timeline/bar/sizing/2026-10-01T09:00:00Z",
        value: 3600,
        text: "Sizing (planning): 1 h",
        tone: "work-planning-a",
      },
      {
        key: "tile/timeline/bar/plan/2026-10-01T10:00:00Z",
        value: 1800,
        text: "Plan (planning): 30 min so far",
        tone: "work-planning-b",
      },
    ]);
    assert.equal(keys(at("timeline/tiles", tab)).length, 5);
  });

  it("draws the Tab of a board with no step", () => {
    const tab = tabOf({});
    assert.deepEqual(keys(tab), ["tile/timeline", "timeline/tiles"]);
    const tile = at("tile/timeline", tab);
    assert.ok(tile.kind === "Tile");
    assert.equal(tile.figure, "—");
    assert.deepEqual(keys(tile), ["tile/timeline/note"]);
    assert.equal(wordsOf(at("tile/timeline/note", tab)), "no step recorded");
  });

  it("sums each kind of work, a fix by its route", () => {
    const history = {
      plan: [{ since: on("09:00"), ended: on("10:00") }],
      remediation: [
        { since: on("10:00"), ended: on("11:00") },
        { since: on("11:00"), ended: on("12:00"), remediation: { pass: 2, route: "re-plan-then-remediation" } },
      ],
      landing: [{ ended: on("13:00") }],
    };
    const tab = tabOf(
      { step: "landed", steps: ["plan", "remediation", "x", "landing"], history },
      { asBuilt: { approx: [{ step: "landing", since: on("12:30"), source: "arrival" }] } },
    );
    const tile = at("tile/timeline", tab);
    assert.equal("figure" in tile && tile.figure, "≈ 3 h 30 min");
    assert.deepEqual(lines(at("tile/timeline/legend", tab)), [
      "planning: Plan",
      "checking: Resolution",
      "landing: Landing",
    ]);
  });

  it("notes what is not summed and what is approximate", () => {
    const steps = ["sizing", "interview", "plan", "branch", "implementation", "qa", "landing"];
    const history = {
      sizing: [{ since: on("09:00"), ended: on("08:00") }],
      plan: [{ ended: on("12:00") }],
      implementation: [{ since: "2026-10-02T09:00:00Z", ended: "2026-10-03T09:00:00Z" }],
    };
    assert.equal(
      noteOf({ step: "landed", steps, history }),
      "1 Oct 2026 – 3 Oct 2026 · not summed: Plan (a bound not recorded) · " +
        "not summed: Sizing (bounds out of order) · no record of: Interview, Branch, Quality Review, Landing",
    );
    const nextDay = "2026-10-02T09:00:00Z";
    const planned = { step: "plan", steps: ["sizing", "plan"], since: on("10:00"), updated: nextDay };
    assert.equal(
      noteOf({ ...planned, history: { sizing: [{ since: on("09:00"), ended: on("10:00") }] } }),
      "so far · 1 Oct 2026",
    );
    assert.equal(
      noteOf({ ...planned, since: "2026-10-01" }),
      "so far · 1 Oct 2026 · not summed: Plan (a bound not recorded) · no record of: Sizing",
    );
    const approx = [
      { step: "plan", since: on("08:00"), source: "arrival" },
      { step: "landing", since: on("14:00"), source: "arrival" },
    ];
    assert.equal(
      noteOf(
        {
          step: "landed",
          steps: ["sizing", "plan", "branch", "landing"],
          history: {
            sizing: [{ since: on("09:00") }],
            plan: [{ ended: on("12:00") }],
            landing: [{ ended: on("15:00") }],
          },
        },
        { asBuilt: { approx } },
      ),
      "1 Oct 2026 · no record of: Branch · ≈ approximate bounds: Landing · " +
        "a recorded time kept over the update's arrival: Sizing's end · " +
        "a recorded time kept over the update's arrival: Plan's start",
    );
  });

  it("draws a line per visit and explains its words", () => {
    const history = {
      sizing: [{ since: on("09:00"), ended: on("09:30") }],
      plan: [{ ended: on("12:00") }],
      landing: [{ ended: on("14:50") }],
    };
    const tab = tabOf(
      { step: "landed", steps: ["sizing", "x", "plan", "y", "landing"], history },
      {
        asBuilt: {
          at: on("15:00"),
          commits: [{ sha: "abcdef1", at: on("11:00"), step: "plan" }],
          approx: [{ step: "landing", since: on("14:00"), source: "arrival" }],
        },
      },
    );
    const visits = lines(at("tile/timeline/visits", tab));
    assert.deepEqual(visits, [
      "Sizing 2026-10-01T09:00:00Z → 2026-10-01T09:30:00Z 30 min",
      "Plan by 2026-10-01T11:00:00Z → 2026-10-01T12:00:00Z —",
      "Landing ≈ 2026-10-01T14:00:00Z → 2026-10-01T15:00:00Z merged ≈ 1 h",
    ]);
    const samples = elementsOf(at("tile/timeline/visits", tab)).filter(({ key }) => key.endsWith("/sample"));
    assert.equal(samples.length, 2);
    assert.equal(
      wordsOf(at("tile/timeline/words", tab)),
      "— not recorded · ≈ the time the update arrived · by: the step under way at its first commit · " +
        "merged: the run's end, the merge",
    );
    const disordered = { sizing: [{ since: on("09:00"), ended: on("08:00") }] };
    const unsummed = tabOf({ step: "landed", history: disordered });
    assert.equal(wordsOf(at("tile/timeline/words", unsummed)), "— not recorded");
    const running = tabOf({ step: "plan", updated: on("10:30") });
    assert.equal(
      wordsOf(at("tile/timeline/words", running)),
      "as of: the step running, to the board's last update · — not recorded",
    );
    assert.equal(lines(at("tile/timeline/visits", running)).at(-1), "Plan — → as of 2026-10-01T10:30:00Z —");
  });
});
