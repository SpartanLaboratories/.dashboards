// Holds src/boards/plan-board/legends.js: when a look counts as drawn, the entries of each Legend from the elements a
// display drew, with every word written out, and the Tracers' Legend. The looks of one display are told apart too.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { VERDICTS } from "../../../../src/boards/reviews.js";
import { AS_BUILT } from "../../../../src/boards/looks.js";
import { isDrawn, legendsOf, tracerLegend } from "../../../../src/boards/plan-board/legends.js";
import {
  HEAD_STATES,
  OPTION_STATES,
  PLAN_STAGE_STATES,
  POINT_STATES,
  RESEARCH_STATES,
  RUN_KINDS,
  STAGE_STATES,
} from "../../../../src/boards/plan-board/states.js";
import { Card, Cell, Chip, Group, Pill, Tag, Text } from "../../../../src/elements/elements.js";
import { Arrow, FullPulse, Ring } from "../../../../src/elements/marks.js";
import { at, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */
/** @typedef {import("../../../../src/elements/types.js").Tone} Tone */

/** Every Legend's name, in the order the test asks for them. */
const NAMES = [
  "run",
  "points",
  "research",
  "stages",
  "options",
  "states",
  "kinds",
  "runs",
  "reviews",
  "dependencies",
  "marks",
  "references",
];

let made = 0;
/** @param {string} glyph @param {string} text @param {Tone} [tone] */
const pill = (glyph, text, tone = "neutral") => Pill({ key: `pill/${++made}`, glyph, text, tone });

/**
 * The Legends of some elements.
 * @param {readonly BoardElement[]} elements
 * @param {readonly string[]} [names]
 * @param {object} [fields]  the board's
 * @param {Partial<Parameters<typeof legendsOf>[3]>} [context]
 */
const legends = (elements, names = NAMES, fields = {}, context = {}) =>
  legendsOf("k", elements, names, { board: boardOf(fields), waitsOn: [], holds: [], ...context });

/**
 * The entries of one Legend.
 * @param {string} name
 * @param {readonly BoardElement[]} elements
 * @param {object} [fields]
 * @param {Partial<Parameters<typeof legendsOf>[3]>} [context]
 */
const entries = (name, elements, fields, context) => lines(legends(elements, [name], fields, context)[0]);

describe("src/boards/plan-board/legends.js", () => {
  it("sees a look in each form of a Pill's text", () => {
    /** @param {string} text @param {import("../../../../src/boards/looks.js").Look} look */
    const sees = (text, look) => isDrawn([Group({ key: "g", children: [pill(look.glyph, text, look.tone)] })], look);
    const { done, unfinished } = STAGE_STATES;
    assert.equal(sees("done", done), true);
    assert.equal(sees("done · more", done), true);
    assert.equal(sees("run at x", RUN_KINDS.run), true);
    assert.equal(sees("Landed into x", HEAD_STATES.landed), true);
    assert.equal(sees("x · done", done), true);
    assert.equal(sees("in progress when the step ended", { ...unfinished, word: "in progress" }), false);
    assert.equal(sees("deferred → accepted", OPTION_STATES.accepted), false);
    assert.equal(isDrawn([pill("✓", "done")], done), false);
    assert.equal(isDrawn([pill("…", "done", "strong-neutral")], done), false);
    assert.equal(isDrawn([Text({ key: "t", text: "done" })], done), false);
  });

  it("writes the entries of a run, its points and its research", () => {
    assert.deepEqual(
      entries("run", [
        pill("●", "Work in progress", "accent"),
        pill("✓", "Landed into feat/x", "good"),
        Chip({ key: "now", text: "Now" }),
        Card({ key: "c1", text: "x", tone: "accent" }),
        Card({ key: "c2", text: "x", tone: "critical" }),
        Card({ key: "c3", text: "x" }),
        Card({ key: "c4", text: "x", tone: "warning" }),
        Card({ key: "c5", text: "x", tone: "serious" }),
      ]),
      [
        "● Work in progress, the run is under way",
        "✓ Landed, merged; nothing is at work",
        "Now, the run's latest report",
        "a unit at work, its run read from its own board",
        "a run that waits on you",
        "a run that waits while its issue's scope is re-decided",
        "a run that was cancelled",
      ],
    );
    const loose = [Text({ key: "t", text: "Now" }), Chip({ key: "c", text: "x", tone: "accent" })];
    assert.deepEqual(entries("run", [pill("●", "Work in progress", "accent"), ...loose]), [
      "● Work in progress, the run is under way",
    ]);
    assert.deepEqual(entries("points", [pill("?", "waiting on you", "warning"), pill("!", "open", "warning")]), [
      "! open, raised during the run, not resolved yet",
      "? waiting on you, a question put to you, not answered yet",
    ]);
    const ringed = Cell({
      key: "r/considered",
      marks: [Ring({ tone: "warning" })],
      children: [pill("◇", "verifying", "warning")],
    });
    const [research] = legends([ringed, pill("✔", "complete", "good")], ["research"]);
    assert.deepEqual(lines(research), [
      "◇ verifying, its findings are being verified",
      "✔ complete, verified; kept until the plan is accepted",
    ]);
    assert.deepEqual(at("k/research/verifying/sample", research).marks, [{ kind: "Ring" }]);
    assert.equal(at("k/research/complete/sample", research).marks, undefined);
    /** @param {readonly BoardElement[]} elements */
    const marks = (elements) => at("k/research/verifying/sample", ...legends(elements, ["research"])).marks;
    const held = [Text({ key: "t", text: "x" }), pill("◇", "verifying", "warning")];
    const ring = { marks: [Ring({ tone: "warning" })] };
    assert.deepEqual(marks([Cell({ key: "r/considered", ...ring, children: held })]), [{ kind: "Ring" }]);
    assert.equal(marks([Cell({ key: "r/considered", children: held })]), undefined);
    assert.equal(marks([Cell({ key: "r/gap", ...ring }), Group({ key: "g", children: held })]), undefined);
  });

  it("writes the entries of the stages, the options and the states", () => {
    assert.deepEqual(
      entries("stages", [
        pill("▶", "in progress", "accent"),
        pill("↺", "sent back", "warning"),
        pill("✓", "done · time not recorded", "strong-neutral"),
      ]),
      [
        "✓ done, a stage finished, or a unit whose part of the step is done",
        "↺ sent back, a check/accept round that sent it back to be revised, not failed",
        "time not recorded: recorded late, with no time",
      ],
    );
    assert.deepEqual(
      entries("options", [
        pill("✓", "deferred → accepted", "good"),
        pill("◐", "partial · chosen", "warning"),
        pill("◌", "deferred", "warning"),
      ]),
      [
        "◐ partial, adopted in part: what was taken, what wasn't",
        "◌ deferred, left open at plan time, settled in column 4",
        "✓ deferred → accepted, left open at plan time, settled in column 4",
      ],
    );
    const rows = [{ id: "a", asBuilt: { state: "landed", into: "feat/x" }, unit: { n: 1 } }];
    assert.deepEqual(
      entries("states", [pill("✓", "landed", "good"), pill("▶", "in progress", "accent")], { kind: "tracking", rows }),
      [
        "✓ landed, merged into the branch feat/x",
        "▶ in progress, being worked on now: a stage, a Row a current stage builds, or a unit whose run is under way",
      ],
    );
  });

  it("writes the entries of the kinds, the runs, the reviews and the dependencies", () => {
    /** @param {string} row @param {string} column @param {string} text */
    const cell = (row, column, text) =>
      Cell({
        key: `design/row/${row}/${column}`,
        children: [Tag({ key: `design/row/${row}/${column}/kind`, text })],
      });
    const cells = [
      cell("a", "gap", "bug"),
      cell("a", "verdict", "build"),
      cell("b", "gap", "limit"),
      cell("c", "gap", "bug"),
    ];
    assert.deepEqual(entries("kinds", [...cells, Tag({ key: "x/gap/kind", text: "loose" })]), [
      "bug, limit: the gap's kind",
      "build: the verdict's kind",
    ]);
    assert.deepEqual(entries("runs", [pill("▶", "run at Plan"), pill("⏸", "waiting on you", "warning")]), [
      "▶ run at <step>, a unit in progress: its own run's step, from its board",
      "⏸ waiting on you, the unit's run waits on you",
    ]);
    assert.deepEqual(
      entries("reviews", [
        pill("✓", "Quality Review 2 · approved", "good"),
        Tag({ key: "x/in-place", text: "✎ fixed in place · no additional review" }),
        Text({ key: "x/findings", text: "2 findings (2 code)" }),
      ]),
      [
        "✓ approved, a review verdict, by its Quality Review number",
        "✎ fixed in place · no additional review, the findings were fixed on the spot, and no additional review ran",
        "n findings (n severity; n kind) beside a review's Pill: the findings it returned, their count, then by " +
          "severity (minor, other), then by kind (documentation, test, code)",
      ],
    );
    assert.deepEqual(entries("reviews", [Text({ key: "x/findings", text: "findings not recorded" })]), []);
    const counted = [Text({ key: "x/count", text: "2 options" }), Tag({ key: "y/findings", text: "2" })];
    assert.deepEqual(entries("reviews", counted), []);
    const waitsOn = [{ issue: 5, build: "blocking", locality: "local-repository" }];
    assert.deepEqual(
      entries("dependencies", [pill("⊘", "blocked by", "warning")], {}, { waitsOn, holds: ["blocks"] }),
      [
        "⊘ blocking, a dependency's build state: its code is not merged yet",
        "⌂ repo, a dependency's locality: this repository",
        "⊘ blocks, this issue is still open: it holds these issues up",
        "⊘ blocked by #n, a blocker of the next unit has not landed",
      ],
    );
  });

  it("writes the entries of the marks and of the references", () => {
    const accent = /** @type {const} */ ({ tone: "accent" });
    const next = Card({
      key: "n",
      text: "x",
      marks: [Ring(accent)],
      children: [Tag({ key: "n/tag", text: "UP NEXT" })],
    });
    assert.deepEqual(entries("marks", [next]), ["UP NEXT still outer Ring: the next unit, not started"]);
    const head = Cell({ key: "design/head/gap", marks: [FullPulse(accent)] });
    assert.deepEqual(entries("marks", [head]), [
      "FullPulse on a column's head: that column at work, no single Row named",
    ]);
    const heldHead = Cell({ key: "design/head/verdict", marks: [Ring(accent)] });
    const arrow = Cell({ key: "x", marks: [Arrow({ to: "y", tone: "accent" })] });
    assert.deepEqual(
      entries("marks", [
        next,
        head,
        heldHead,
        arrow,
        Chip({ key: "p", text: "x", marks: [FullPulse(accent)] }),
        Card({ key: "h", text: "x", tone: "accent", marks: [Ring({})] }),
      ]),
      [
        "FullPulse, breathing: being worked on now",
        "Ring alone, still: being worked on, paused while the run waits on you",
        "UP NEXT still outer Ring: the next unit, not started",
        "FullPulse on a column's head: that column at work, no single Row named",
        "Ring alone on a column's head: that column at work, paused while the run waits on you",
        "an Arrow to a Verdict: that verdict being written",
      ],
    );
    assert.deepEqual(entries("marks", [Cell({ key: "x", marks: [Ring({ tone: "warning" })] })]), []);
    assert.deepEqual(entries("marks", [arrow], { wip: { step: "halted", resume: "plan" } }), [
      "an Arrow to a Verdict: that verdict being written, held still while the run waits on you",
    ]);
    assert.deepEqual(entries("references", [Chip({ key: "c", text: "§42?" })]), [
      "§n?, a section number read from its link alone: the plan file was not there to tell §4.2 from §42",
    ]);
    assert.deepEqual(entries("references", [Chip({ key: "c", text: "§4.2" })]), []);
  });

  it("writes the Legends asked for, in their order", () => {
    const elements = [
      pill("●", "Work in progress", "accent"),
      pill("!", "open", "warning"),
      pill("▶", "in progress", "accent"),
    ];
    assert.deepEqual(
      legends(elements, ["states", "run", "points", "unknown"]).map(({ key, text }) => `${key}: ${text}`),
      ["k/states: States", "k/run: The run", "k/points: Questions and open points"],
    );
    assert.deepEqual(legends([]), []);
  });

  it("passes over what has its Legend from the data", () => {
    const depends = Group({ key: "wip/facts/depends", children: [pill("✕", "dropped", "critical")] });
    assert.deepEqual(legends([Group({ key: "wip", children: [depends] })], ["states"]), []);
  });

  it("tells the looks of one display apart", () => {
    const { current: _, ...stages } = STAGE_STATES;
    /** @param {readonly Readonly<Record<string, import("../../../../src/boards/looks.js").Look>>[]} tables */
    const alike = (tables) => {
      const names = tables.flatMap((table) =>
        Object.values(table).map(({ glyph, tone, word }) => `${glyph} ${word} ${tone}`),
      );
      return names.filter((name, index) => names.indexOf(name) !== index);
    };
    const shared = [RESEARCH_STATES, AS_BUILT, RUN_KINDS, VERDICTS];
    assert.deepEqual(alike([HEAD_STATES, POINT_STATES, stages, PLAN_STAGE_STATES, ...shared]), []);
    assert.deepEqual(alike([OPTION_STATES, ...shared]), []);
  });

  it("explains the Tracers", () => {
    const tracing = /** @type {const} */ ({
      tile: "rows",
      steps: ["sizing"],
      words: "Sizing",
      tone: "work-planning-b",
      to: "x",
      seconds: 60,
      approx: false,
      running: false,
      visits: 1,
    });
    const { seconds: _, ...untimed } = tracing;
    const { to: __, ...none } = { ...untimed, steps: [], visits: 0 };
    const { to: ___, ...unrun } = { ...untimed, visits: 0 };
    assert.deepEqual(keys(tracerLegend("k", [tracing])), ["k/drawn"]);
    const legend = tracerLegend("k", [tracing, untimed, none]);
    assert.equal(legend?.text, "Tracers");
    assert.deepEqual(lines(legend), [
      "a tracer: from a Tile up to the steps that made it, in the tone of their kind of work, its label their time",
      'a tracer that says "—": its steps have no time recorded',
      "no tracer: a Tile with no step of its own",
    ]);
    assert.equal(wordsOf(at("k/drawn/sample", legend)), "");
    assert.equal(tracerLegend("k", [unrun]), undefined);
    assert.equal(tracerLegend("k", []), undefined);
  });
});
