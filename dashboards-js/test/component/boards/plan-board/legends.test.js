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
  RECONCILIATIONS,
  RESEARCH_STATES,
  RUN_KINDS,
  STAGE_STATES,
  TEST_RESULTS,
} from "../../../../src/boards/plan-board/states.js";
import {
  Badge,
  Bar,
  Card,
  Cell,
  Chip,
  CodeLabel,
  Group,
  Orbit,
  Pill,
  Row,
  ShareBar,
  Switch,
  Tag,
  Text,
} from "../../../../src/elements/elements.js";
import { Arrow, FullPulse, Ring } from "../../../../src/elements/marks.js";
import { at, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */
/** @typedef {import("../../../../src/elements/types.js").Tone} Tone */

/** The names of the Legends the cases ask for where they name none, in that order: twelve of the Legends, not all. */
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

  it("reads both sides of a Switch", () => {
    // A look on one side alone has its entry, though a renderer shows the other side.
    const sides = Switch({
      key: "s",
      text: "with the boards",
      offChildren: [Group({ key: "off", children: [pill("✓", "as planned", "good")] })],
      onChildren: [Group({ key: "on", children: [pill("+", "amended", "warning")] })],
    });
    assert.deepEqual(entries("states", [sides]), [
      "✓ as planned, built as the verdict says",
      "+ amended, built as decided, plus changes added in implementation or review",
    ]);
    assert.equal(isDrawn([sides], AS_BUILT.amended), true);
    assert.equal(isDrawn([sides], AS_BUILT.deviated), false);
  });

  it("says a state's word behind a count", () => {
    /** @param {string} text @param {import("../../../../src/boards/looks.js").Look} look */
    const sees = (text, look) => isDrawn([pill(look.glyph, text, look.tone)], look);
    assert.equal(sees("3 as planned", AS_BUILT["as-planned"]), true);
    assert.equal(sees("12 passed", TEST_RESULTS.passed), true);
    assert.equal(sees("4 failed · 4 passed, 2 failed", TEST_RESULTS.failed), true);
    // The number is no word of the state's own: "3 as planned" does not say "planned".
    assert.equal(sees("3 as planned", RECONCILIATIONS.planned), false);
    assert.equal(sees("as planned", RECONCILIATIONS.planned), false);
    assert.equal(sees("x3 passed", TEST_RESULTS.passed), false);
  });

  it("writes each new Legend of what was drawn", () => {
    const systems = [
      { slug: "core", name: "Core", slot: 2 },
      { slug: "tools", name: "Internal Tooling" },
      { slug: "x" },
    ];
    /** @param {Partial<Parameters<typeof legendsOf>[3]>} context */
    const ofSystems = (context) => lines(legends([], ["systems"], { systems }, context)[0]);
    // systems: of what the display hands, each colour once in the tones' order, with its own words for no colour.
    assert.deepEqual(ofSystems({ systems: ["core"] }), ["Core"]);
    assert.deepEqual(ofSystems({ systems: ["tools", undefined, "core", "core", "x", "gone"], none: "outside" }), [
      "Core",
      "Internal Tooling",
      "outside",
    ]);
    assert.deepEqual(ofSystems({ systems: [undefined] }), ["no system colour"]);
    assert.deepEqual(ofSystems({ systems: ["core"], apart: true }), [
      "Core",
      "an impact change of no single system: the impact as a whole, or a party outside this repository's systems",
    ]);
    assert.deepEqual(keys(legends([], ["systems"], { systems }, { systems: ["core", "x"], apart: true })[0]), [
      "k/systems/system-2",
      "k/systems/neutral",
      "k/systems/apart",
    ]);
    assert.deepEqual(legends([], ["systems"], { systems }, {}), []);
    // reconciliation: the state drawn, and a landed unit with no record where its dashed line stands.
    const partly = pill("◐", "partly reconciled · 1 of 2 units", "warning");
    const missing = Group({
      key: "final/changes/own/missing",
      state: "planned",
      children: [Text({ key: "m", text: "x" })],
    });
    assert.deepEqual(entries("reconciliation", [partly]), [
      "◐ partly reconciled, impact partly reconciled: changes recorded as the work lands",
    ]);
    const planned = Pill({ key: "p", glyph: "…", text: "planned", state: "planned" });
    assert.deepEqual(entries("reconciliation", [planned, pill("✓", "as built", "good"), partly, missing]), [
      "… planned, impact planned: the plan's, nothing reconciled yet",
      "◐ partly reconciled, impact partly reconciled: changes recorded as the work lands",
      "✓ as built, impact as built: reconciled with the build",
      "a landed unit whose effect on the impact is not recorded yet",
    ]);
    const [legend] = legends([planned, missing], ["reconciliation"]);
    assert.equal(legend?.text, "The consequences");
    assert.equal(at("k/reconciliation/missing/sample", legend).state, "planned");
    assert.deepEqual(entries("reconciliation", [Group({ key: "final/changes/own/missing" })]), []);
    assert.deepEqual(entries("reconciliation", []), []);
    // parties: the Orbit's centre and what a track is, where an Orbit stands.
    const orbit = Orbit({ key: "who/orbit", text: "#1", children: [Group({ key: "who/orbit/systems" })] });
    assert.deepEqual(entries("parties", [orbit]), [
      "the change, at the centre",
      "a party Orbit: one kind of party, further from the change outwards",
    ]);
    assert.deepEqual(at("k/parties/centre/sample", ...legends([orbit], ["parties"])), {
      kind: "Box",
      key: "k/parties/centre/sample",
      corners: "round",
    });
    assert.deepEqual(entries("parties", []), []);
    // compatibilities: a Box per tone of what stands for an entry, the Pill where one is drawn, and the Tags.
    const who = /** @type {const} */ ({ display: "who" });
    const consequences = /** @type {const} */ ({ display: "consequences" });
    const red = Chip({ key: "who/orbit/others/1", text: "1", tone: "critical" });
    const yellow = Row({ key: "who/list/2", text: "2", tone: "warning" });
    const breaking = Pill({ key: "who/list/2/effect/compatibility", glyph: "✕", text: "breaking", tone: "critical" });
    assert.deepEqual(entries("compatibilities", [red], {}, who), ["breaking: a consumer breaks unless it adapts"]);
    assert.deepEqual(entries("compatibilities", [yellow, red, breaking], {}, who), [
      "breaking: a consumer breaks unless it adapts",
      "worth noting: a deprecation or other non-breaking change",
      "✕ breaking, the entry's compatibility, where its effect does not say so",
    ]);
    const card = Card({ key: "consequences/api/1", text: "x", tone: "warning" });
    const plain = Card({ key: "consequences/units/unit/a", text: "a", tone: "system-2" });
    const noted = Pill({
      key: "consequences/api/1/line/compatibility",
      glyph: "⚠",
      text: "worth noting",
      tone: "warning",
    });
    const tag = Tag({ key: "consequences/api/1/line/system", text: "Core" });
    assert.deepEqual(entries("compatibilities", [card, noted, tag], {}, consequences), [
      "worth noting: a deprecation or other non-breaking change",
      "⚠ worth noting, the card's compatibility, where no mark on it says so",
      "a red or yellow card names its system as a Tag",
    ]);
    assert.deepEqual(entries("compatibilities", [card, plain, tag], {}, consequences), [
      "worth noting: a deprecation or other non-breaking change",
      "a system's colour: nothing breaks, nothing to note; a red or yellow card names its system as a Tag",
    ]);
    // A Card of another kind in red, and a Pill of the same look that is no compatibility's, bring none.
    const other = Card({ key: "consequences/none", text: "x", tone: "critical" });
    assert.deepEqual(
      entries("compatibilities", [other, pill("✕", "breaking", "critical"), plain], {}, consequences),
      [],
    );
    // effects, needs and changes: the states drawn, by their tables; two needs and two removals differ by their tone.
    assert.deepEqual(entries("effects", [pill("~", "behaviour change", "warning"), pill("○", "no change")]), [
      "○ no change, effect downstream",
      "~ behaviour change, effect downstream",
    ]);
    assert.deepEqual(entries("needs", [pill("!", "required change", "critical"), pill("○", "nothing to change")]), [
      "○ nothing to change, what a consumer must change",
      "! required change, what a consumer must change: not adapting breaks it",
    ]);
    assert.deepEqual(entries("needs", [pill("!", "required change", "warning")]), [
      "! required change, what a consumer must change: it does not break",
    ]);
    assert.deepEqual(entries("changes", [pill("✕", "removed"), pill("+", "added")]), [
      "+ added, API change",
      "✕ removed, API change: no released version had it, so nothing breaks",
    ]);
    assert.deepEqual(entries("changes", [pill("✕", "removed", "critical")]), ["✕ removed, API change"]);
    assert.deepEqual([entries("effects", []), entries("needs", []), entries("changes", [])], [[], [], []]);
    // release: the Badge, with each mark drawn on any.
    /** @param {string} key @param {string} text */
    const badge = (key, text) => Badge({ key, text });
    assert.deepEqual(
      entries("release", [badge("consequences/head/release", "version · feat · a feature release · 1.3.0")]),
      ["version · …, the release this change takes"],
    );
    assert.deepEqual(
      entries("release", [
        badge("who/release/badge", "version · no version moves · new, unreleased: its first release is its own"),
        badge("consequences/units/unit/a/line/release", "version · no version moves · nothing published"),
        badge("consequences/units/unit/b/line/release", "version · no version moves · rides 2.0.0, unreleased"),
        badge("consequences/units/unit/c/line/release", "version · first release, 1.0.0"),
      ]),
      [
        "version · …, the release this change takes; " +
          "new, unreleased: the artifact has no release yet, so no existing version moves; " +
          "nothing published: the change touches no published artifact, so no version moves; " +
          "rides …, unreleased: the change lands into the version named, already set and not yet released, and is " +
          "released with it, so no version moves; " +
          "first release, …: the change made the artifact's first release, at the version named, so there was no " +
          "earlier version to move",
      ],
    );
    assert.deepEqual(entries("release", [badge("x/call", "call · Stable Core")]), []);
    // tiers: the two Badges, with closed and what is not stated where drawn.
    const tiers =
      "call · … and implement · …, its stability tiers, to call it and to implement or subclass it, as its API " +
      "entry records them";
    assert.deepEqual(
      entries("tiers", [badge("x/call", "call · Stable Core"), badge("x/implement", "implement · Experimental")]),
      [tiers],
    );
    assert.deepEqual(
      entries("tiers", [badge("x/call", "call · not stated ?"), badge("x/implement", "implement · closed")]),
      [`${tiers}; closed: nothing can implement it; not stated ?: none recorded`],
    );
    assert.deepEqual(entries("tiers", [badge("x/release", "version · no version moves")]), []);
    // dumps: a Box per part of a dump's Bar, by its tone, and the checks drawn. The members kept from the base are
    // written with no tone: the part's is its Bar's, and the Bar's neutral.
    const base = { key: "consequences/dumps/dump/a/bar/base", value: 3, text: "3 kept from the base" };
    const added = {
      key: "consequences/dumps/dump/a/bar/added",
      value: 2,
      text: "2 added",
      tone: /** @type {const} */ ("good"),
    };
    const removed = {
      key: "consequences/dumps/dump/a/bar/removed",
      value: 1,
      text: "1 removed",
      tone: /** @type {const} */ ("critical"),
    };
    const dumpBar = (/** @type {readonly import("../../../../src/elements/types.js").Part[]} */ parts) =>
      Bar({ key: "consequences/dumps/dump/a/bar", parts });
    assert.deepEqual(dumpBar([base]).parts, [base]);
    assert.deepEqual(entries("dumps", [dumpBar([base])]), ["members kept from the base"]);
    assert.deepEqual(entries("dumps", [dumpBar([base, removed, added]), pill("✓", "nothing removed", "good")]), [
      "members kept from the base",
      "members added",
      "members removed",
      "✓ nothing removed, the dump lost no class or member",
    ]);
    assert.deepEqual(keys(legends([dumpBar([base, removed, added])], ["dumps"])[0]), [
      "k/dumps/base",
      "k/dumps/added",
      "k/dumps/removed",
    ]);
    assert.deepEqual(
      entries("dumps", [pill("!", "a recorded removal", "warning"), pill("✕", "an unrecorded removal", "critical")]),
      [
        "! a recorded removal, the dump lost a class or member, and an API entry records it",
        "✕ an unrecorded removal, the dump lost a class or member that no API entry records",
      ],
    );
    assert.deepEqual(entries("dumps", []), []);
    // merges: the same of a unit's Bar, with the scale; what the longest leaves over has no entry of its own.
    const mergeBar = Bar({
      key: "consequences/merges/unit/a/bar",
      parts: [
        { key: "consequences/merges/unit/a/bar/base", value: 3, text: "3 kept from the unit's base" },
        { key: "consequences/merges/unit/a/bar/added", value: 2, text: "2 added", tone: "good" },
        { key: "consequences/merges/unit/a/bar/rest", value: 4, tone: "background" },
      ],
    });
    assert.deepEqual(entries("merges", [mergeBar]), [
      "classes kept from the unit's base",
      "classes its merge added",
      "one scale over all the units, the longest setting it",
    ]);
    // Each Legend reads its own Bars alone.
    assert.deepEqual(
      [entries("merges", [dumpBar([base])]), entries("dumps", [mergeBar]), entries("merges", [])],
      [[], [], []],
    );
    // seams: each of what a new interface's Row holds, where it is drawn.
    const seam = "consequences/dumps/dump/a/seams/seam/Form";
    const seamRow = (/** @type {Tone} */ tone, /** @type {readonly BoardElement[]} */ children) =>
      Row({ key: seam, text: "Form", tone, children: [Cell({ key: `${seam}/cell`, children })] });
    const supplied = CodeLabel({ key: `${seam}/supplied/1/name`, text: ".Text" });
    assert.deepEqual(entries("seams", [seamRow("system-2", [supplied])]), [
      "a supplied implementation, a nested one as .Name",
    ]);
    assert.deepEqual(
      entries("seams", [
        seamRow("neutral", [
          supplied,
          Tag({ key: `${seam}/supplied/1/new`, text: "new" }),
          CodeLabel({ key: `${seam}/taken/1`, text: "Vault.write" }),
          CodeLabel({ key: `${seam}/taken/2`, text: "Vault.form ↩" }),
          CodeLabel({ key: `${seam}/what/gate`, text: "@OptIn(X::class)" }),
          Text({ key: `${seam}/what/gap`, text: "⚠ gap: the dump does not record this gate" }),
        ]),
      ]),
      [
        "a supplied implementation, a nested one as .Name; new: the change added it",
        "↩ a member that returns it",
        "the opt-in gate its API entry names",
        "⚠ gap: what the dump cannot show",
        "no API entry with a system names it",
      ],
    );
    assert.deepEqual(
      entries("seams", [seamRow("system-2", [CodeLabel({ key: `${seam}/taken/1`, text: "Vault.write" })])]),
      [],
    );
    assert.deepEqual(entries("seams", []), []);
    // Each new Legend by its head.
    const heads = legends(
      [orbit, red, breaking, pill("○", "no change"), pill("○", "nothing to change"), pill("+", "added")],
      ["parties", "compatibilities", "effects", "needs", "changes"],
      {},
      who,
    ).map(({ key, text }) => `${key}: ${text}`);
    assert.deepEqual(heads, [
      "k/parties: The Orbit",
      "k/compatibilities: Compatibility",
      "k/effects: Effects downstream",
      "k/needs: What a consumer must change",
      "k/changes: API changes",
    ]);
    const more = legends(
      [
        badge("x/release", "version · no version moves"),
        badge("x/call", "call · internal"),
        dumpBar([base]),
        seamRow("neutral", []),
        mergeBar,
      ],
      ["release", "tiers", "dumps", "seams", "merges"],
    ).map(({ key, text }) => `${key}: ${text}`);
    assert.deepEqual(more, [
      "k/release: The release",
      "k/tiers: Stability tiers",
      "k/dumps: The ABI dumps",
      "k/seams: New interfaces",
      "k/merges: After each merge",
    ]);
    // stages: a stage its run did not finish, in every display; and among the Rows by stage the display's own words
    // for a finished stage and for the one at work, which has an entry there. A Row's own state is no stage's.
    const stopped = Pill({ key: "s", glyph: "…", text: "not finished when the run ended", state: "planned" });
    assert.deepEqual(entries("stages", [stopped]), [
      "… not finished when the run ended, a stage not finished when the run ended",
    ]);
    assert.equal(at("k/stages/stopped/sample", ...legends([stopped], ["stages"])).state, "planned");
    const built = /** @type {const} */ ({ display: "how-built" });
    const done = Pill({ key: "how-built/row/a/stage/S1/state", glyph: "✓", text: "done", tone: "strong-neutral" });
    const atWork = Pill({ key: "how-built/row/a/stage/S2/state", glyph: "▶", text: "in progress", tone: "accent" });
    const rowState = Pill({ key: "how-built/row/a/end/state", glyph: "▶", text: "in progress", tone: "accent" });
    assert.deepEqual(entries("stages", [stopped, atWork, done], {}, built), [
      "✓ done, a work stage finished (a check with no result recorded reads so too)",
      "▶ in progress, the stage at work now",
      "… not finished when the run ended, a stage not finished when the run ended",
    ]);
    assert.deepEqual(keys(legends([stopped, atWork, done], ["stages"], {}, built)[0]), [
      "k/stages/done",
      "k/stages/current",
      "k/stages/stopped",
    ]);
    const halted = { wip: { step: "halted", resume: "implementation" } };
    assert.deepEqual(entries("stages", [atWork], halted, built), [
      "▶ in progress, the stage at work, paused while the run waits on you",
    ]);
    assert.deepEqual(entries("stages", [rowState], {}, built), []);
    assert.deepEqual(entries("stages", [done, atWork]), [
      "✓ done, a stage finished, or a unit whose part of the step is done",
    ]);
    // marks: among the Rows by stage, the mark of a stage's column, by the Cells that carry it.
    const pulsing = Cell({ key: "how-built/head/stage/S2", text: "S2", marks: [FullPulse({ tone: "accent" })] });
    const ringed = Cell({ key: "how-built/row/a/stage/S2", text: "S2", tone: "accent", marks: [Ring({})] });
    assert.deepEqual(entries("marks", [pulsing, ringed], {}, built), [
      "a stage's column in a FullPulse: its stage at work now",
      "a stage's column, the Ring alone: its stage at work, paused while the run waits on you",
    ]);
    assert.deepEqual(keys(legends([pulsing, ringed], ["marks"], {}, built)[0]), ["k/marks/active", "k/marks/held"]);
    assert.deepEqual(at("k/marks/held/sample", ...legends([ringed], ["marks"], {}, built)).marks, [
      { kind: "Ring", tone: "accent" },
    ]);
    assert.deepEqual(entries("marks", [pulsing]), ["FullPulse, breathing: being worked on now"]);
    assert.deepEqual(entries("marks", [Cell({ key: "how-built/row/a/end", text: "As built" })], {}, built), []);
    // matrix: what a missing Cell and the count say, wherever the Rows by stage stand, and the two Tags where drawn.
    const matrix = (/** @type {readonly BoardElement[]} */ children) => Group({ key: "how-built/rows", children });
    assert.deepEqual(entries("matrix", [matrix([])]), [
      "no Cell of a stage in a Row: the stage does not touch it",
      "<n> stages, how many touch the Row",
    ]);
    const tags = [Tag({ key: "r/end/left", text: "left for later" }), Tag({ key: "r/end/none", text: "no stage" })];
    assert.deepEqual(entries("matrix", [matrix(tags)]), [
      "no Cell of a stage in a Row: the stage does not touch it",
      "<n> stages, how many touch the Row",
      "no stage, a Row to be built that no stage names",
      "left for later, a Row its verdict leaves as is",
    ]);
    assert.deepEqual(keys(legends([matrix(tags)], ["matrix"])[0]), [
      "k/matrix/empty",
      "k/matrix/count",
      "k/matrix/none",
      "k/matrix/left",
    ]);
    assert.deepEqual(entries("matrix", [Text({ key: "how-built/none", text: "x" })]), []);
    // lines: a Box for each tone of a part that is no system's colour, a part with no tone read as its bar's; what a
    // part is, where a bar stands; and how the lines were read, where the record names its merge.
    const share = (/** @type {readonly import("../../../../src/elements/types.js").Part[]} */ parts) =>
      ShareBar({ key: "how-built/lines/without/bar", parts });
    const inSystem = { key: "b/1", value: 3, text: "src/", tone: /** @type {const} */ ("system-2") };
    const several = { key: "b/2", value: 2, text: "lib/", tone: /** @type {const} */ ("strong-neutral") };
    const documents = { key: "b/3", value: 1, text: "docs/" };
    const own = { key: "b/own", value: 1, text: "its own files", tone: /** @type {const} */ ("background") };
    const part =
      "a part: the lines changed under the folder, added plus removed, of the kinds counted; a folder that holds " +
      "one folder alone is drawn as one with it";
    assert.deepEqual(share([documents]).parts, [documents]);
    assert.deepEqual(entries("lines", [share([inSystem])]), [part]);
    assert.deepEqual(entries("lines", [share([documents])]), [
      "documents, build files and generated boards only: no system colour",
      part,
    ]);
    const all = Switch({
      key: "s",
      text: "s",
      offChildren: [share([inSystem, own])],
      onChildren: [share([several, documents])],
    });
    assert.deepEqual(entries("lines", [all]), [
      "code, tests or ABI dumps of several systems, or of a system with no colour on this board",
      "documents, build files and generated boards only: no system colour",
      "a folder's own files: what its folders leave of it",
      part,
    ]);
    assert.deepEqual(keys(legends([all], ["lines"])[0]), [
      "k/lines/several",
      "k/lines/documents",
      "k/lines/own",
      "k/lines/part",
    ]);
    assert.deepEqual(
      ["several", "documents", "own"].map((name) => at(`k/lines/${name}/sample`, ...legends([all], ["lines"])).tone),
      ["strong-neutral", undefined, "background"],
    );
    /** @param {object} computed */
    const footprint = (computed) => ({
      asBuilt: { footprint: { computed, totals: { byKind: {} }, tree: [], largest: [], rest: {} } },
    });
    const read = "; folders kept four levels below the repository's root, the largest files by name";
    assert.deepEqual(entries("lines", [], footprint({ base: "aaaaaaa", merge: "bbbbbbb" })), [
      `read with git at the landing, the merge against its first parent (aaaaaaa → bbbbbbb)${read}`,
    ]);
    assert.deepEqual(entries("lines", [share([inSystem])], footprint({ merge: "bbbbbbb" })), [
      part,
      `read with git at the landing, the merge against its first parent (no parent → bbbbbbb)${read}`,
    ]);
    assert.deepEqual(keys(legends([], ["lines"], footprint({ merge: "bbbbbbb" }))[0]), ["k/lines/read"]);
    assert.deepEqual(entries("lines", [], footprint({ base: "aaaaaaa" })), []);
    assert.deepEqual(
      legends([matrix([]), share([documents])], ["matrix", "lines"]).map(({ key, text }) => `${key}: ${text}`),
      ["k/matrix: The Rows against the stages", "k/lines: Lines by folder"],
    );
    // sets: an entry for each set whose tone an element carries, in the sets' order; and for no test set, whose tone
    // tells nothing, where what stands for its classes is: a list's Group, a Cell of a module's Row, of a unit's
    // among them, and a Cell of a Row's.
    const inSet = (/** @type {string} */ key, /** @type {Tone} */ tone) => Card({ key, text: "x", tone });
    const noSet = (/** @type {string} */ key) => Cell({ key, text: "no test set" });
    assert.deepEqual(
      entries("sets", [
        inSet("tests/added/class/x", "test-set-uat"),
        Cell({ key: "tests/other/module/core/set/e2e", text: "e2e", tone: "test-set-e2e" }),
        Cell({ key: "tests/by-row/row/a/set/gating", text: "gating", tone: "test-set-gating" }),
        inSet("tests/relevant/class/y", "test-set-gating"),
      ]),
      ["gating", "e2e", "uat"],
    );
    for (const key of [
      "tests/amended/set/none",
      "tests/other/module/core/set/none",
      "tests/other/unit/a/module/core/set/none",
      "tests/by-row/row/a/set/none",
    ]) {
      assert.deepEqual(entries("sets", [noSet(key)]), ["no test set"], key);
    }
    const ofSets = legends(
      [inSet("tests/amended/class/x", "test-set-component"), noSet("tests/added/set/none")],
      ["sets"],
    );
    assert.deepEqual(keys(ofSets[0]), ["k/sets/component", "k/sets/none"]);
    assert.deepEqual(
      ["component", "none"].map((set) => at(`k/sets/${set}/sample`, ...ofSets).tone),
      ["test-set-component", undefined],
    );
    // A class whose name is set and what tells it apart none, a neutral element elsewhere, and the word of a set
    // beside a class linked to no Row, bring no entry.
    assert.deepEqual(
      entries("sets", [
        Card({ key: "tests/added/class/core/set/none", text: "set" }),
        Group({ key: "tests/added/set/gating" }),
        Text({ key: "tests/by-row/unlinked/x/set", text: "no test set" }),
      ]),
      [],
    );
    // results: the states drawn, a count before the word and the run's counts after it passed over; and the look of
    // what is counted only.
    assert.deepEqual(
      entries("results", [
        pill("✕", "failed · 2 passed, 1 failed", "critical"),
        pill("✓", "2 passed", "good"),
        pill("↷", "skipped"),
        Pill({ key: "n", glyph: "…", text: "1 not run yet", state: "planned" }),
        pill("⊘", "not run: untouched by this change"),
      ]),
      [
        "✓ passed, its latest run passed",
        "✕ failed, its latest run failed",
        "↷ skipped, its latest run skipped it",
        "… not run yet, no result recorded yet (pending)",
        "⊘ not run: untouched by this change, counted only: never run for this change",
      ],
    );
    assert.deepEqual(entries("results", []), []);
    // linked: what a Cell of By Row says, where its Pill of the worst stands, and what is said of a Row with no
    // class, each where it is drawn; on a tracking issue's board in its own words.
    const worst = Pill({ key: "tests/by-row/row/a/set/gating/worst", glyph: "✓", text: "passed", tone: "good" });
    const said = (/** @type {string} */ text) => Text({ key: `t/${text.length}`, text });
    assert.deepEqual(entries("linked", [worst]), [
      "a Cell: the classes of that test set linked to the Row, their tests, and the worst latest result among them",
    ]);
    assert.deepEqual(entries("linked", [worst, said("no tests recorded"), said("none linked")], { kind: "tracking" }), [
      "a Cell: the classes of that test set linked to the unit's Rows, their tests, and the worst latest result " +
        "among them",
      "none linked, no class names this Row: not a failed test, and nothing pending",
      "no tests recorded, the unit's board records no test class",
    ]);
    assert.deepEqual(keys(legends([worst, said("no tests recorded"), said("none linked")], ["linked"])[0]), [
      "k/linked/cell",
      "k/linked/none",
      "k/linked/unrecorded",
    ]);
    assert.deepEqual(
      entries("linked", [said("none linked yet"), Pill({ key: "about/tests/a/gating/worst", glyph: "✓", text: "x" })]),
      [],
    );
    assert.deepEqual(
      legends([noSet("tests/added/set/none"), pill("✓", "passed", "good"), worst], ["sets", "results", "linked"]).map(
        ({ key, text }) => `${key}: ${text}`,
      ),
      ["k/sets: Test sets", "k/results: Latest results", "k/linked: Rows and their classes"],
    );
    // blocks: an entry for each tone of an Arrow from a unit to one it blocks, a short Line with its head at the end.
    /** @param {Tone} tone @param {Tone} [own]  the Arrow's own tone, none written when left out */
    const blocking = (tone, own) =>
      Card({
        key: `c/${++made}`,
        text: "x",
        tone,
        marks: [Arrow({ to: "y", ...(own === undefined ? {} : { tone: own }) })],
      });
    const [landedWords, openWords] = [
      "an Arrow: from a unit to one it blocks; it has landed",
      "an Arrow in this tone: its blocker has not landed",
    ];
    assert.deepEqual(entries("blocks", [blocking("system-2", "warning"), blocking("system-2", "neutral")]), [
      landedWords,
      openWords,
    ]);
    assert.deepEqual(entries("blocks", [blocking("system-2", "warning")]), [openWords]);
    // An Arrow written with no tone is in its Card's.
    assert.deepEqual(entries("blocks", [blocking("neutral")]), [landedWords]);
    assert.deepEqual(entries("blocks", [blocking("system-2"), blocking("neutral", "accent")]), []);
    const [blocks] = legends([blocking("neutral", "warning"), blocking("neutral")], ["blocks"]);
    assert.deepEqual(
      [blocks?.key, blocks?.text, keys(blocks)],
      ["k/blocks", "What blocks what", ["k/blocks/landed", "k/blocks/open"]],
    );
    const sample = at("k/blocks/open/sample", blocks);
    assert.deepEqual([sample.kind, sample.tone, "heads" in sample ? sample.heads : ""], ["Line", "warning", "end"]);
  });

  it("takes an accent Arrow alone for a Verdict being written", () => {
    /** @param {Tone} tone  the Card's @param {Tone} [own]  the Arrow's own tone, none written when left out */
    const pointing = (tone, own) =>
      Card({
        key: `a/${++made}`,
        text: "x",
        tone,
        marks: [Arrow({ to: "y", ...(own === undefined ? {} : { tone: own }) })],
      });
    const charging = ["an Arrow to a Verdict: that verdict being written"];
    assert.deepEqual(entries("marks", [pointing("neutral", "accent")]), charging);
    // An Arrow written with no tone is in the tone of what carries it.
    assert.deepEqual(entries("marks", [pointing("accent")]), charging);
    // An Arrow from a unit to one it blocks, in warning or in neutral, is none to a Verdict.
    assert.deepEqual(entries("marks", [pointing("neutral", "warning"), pointing("system-2", "neutral")]), []);
    assert.deepEqual(entries("marks", [pointing("neutral"), pointing("warning")]), []);
    assert.deepEqual(entries("marks", [pointing("neutral", "warning"), pointing("neutral", "accent")]), charging);
  });

  it("tells the Ring round all the Rows from that of the unit up next", () => {
    const accent = /** @type {const} */ ({ tone: "accent" });
    // A tracking board that waits with the column As built at work, and a unit up next in it.
    const next = Card({
      key: "final/shown/all/row/b",
      text: "b",
      marks: [Ring(accent)],
      children: [Group({ key: "b/next", children: [Tag({ key: "b/next/tag", text: "UP NEXT" })] })],
    });
    const other = Card({ key: "final/shown/all/row/a", text: "a" });
    const shown = Group({ key: "final/shown", marks: [Ring(accent)], children: [other, next] });
    assert.deepEqual(entries("marks", [shown]), [
      "Ring alone, still: being worked on, paused while the run waits on you",
      "UP NEXT still outer Ring: the next unit, not started",
    ]);
    // A Ring whose own element holds the Tag is the unit's alone.
    assert.deepEqual(entries("marks", [next]), ["UP NEXT still outer Ring: the next unit, not started"]);
    const plain = Group({ key: "g", marks: [Ring(accent)], children: [Tag({ key: "g/tag", text: "UP NEXT" })] });
    assert.deepEqual(entries("marks", [plain]), ["UP NEXT still outer Ring: the next unit, not started"]);
  });
});
