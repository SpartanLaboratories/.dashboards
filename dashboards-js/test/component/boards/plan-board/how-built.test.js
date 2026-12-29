// Holds src/boards/plan-board/how-built.js: a Row's Cells, one for each stage that touches it and no other; a stage
// its run did not finish; the Rows to be built that no stage names; a stage with no id; what the entry of a Cell and a
// Row's entry say of the stages; and what is said where no stage is recorded.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cellEntries, howItWasBuilt, stageEntries, stagesPart } from "../../../../src/boards/plan-board/how-built.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/** @param {object} fields */
const tabOf = (fields) => howItWasBuilt(boardOf(fields));

/** @param {BoardElement} element */
const textOf = (element) => ("text" in element ? (element.text ?? "") : "");

/** @param {readonly object[]} stages @param {object} [wip] @returns the fields of a run at its implementation */
const building = (stages, wip = {}) => ({ wip: { step: "implementation", stages, ...wip } });

/** @param {object} fields @param {string} [id]  @returns what a Row's entry says of its stages, part by part */
const stagesOf = (fields, id = "a") => {
  const board = boardOf(fields);
  const part = stagesPart(`about/row/${id}/stages`, rowIn(board, id), board);
  return part === undefined ? undefined : [part.text, ...lines(part)];
};

/** @param {object} fields  @returns each entry of a Cell by its subject, with its text and its sentence */
const sentences = (fields) =>
  cellEntries(boardOf(fields)).map(({ children = [], subject, text }) => [
    subject,
    text,
    wordsOf(at(`about/cell/${subject.slice("cell:".length)}/words`, ...children)),
  ]);

describe("src/boards/plan-board/how-built.js", () => {
  it("gives a Row a Cell for each stage that touches it, and no other", () => {
    const stages = [
      { id: "S1", name: "The `reader`", kind: "work", state: "done", rows: ["a", "ghost"] },
      { id: "S2", kind: "check", state: "current", rows: ["a"] },
      { id: "S3", kind: "odd", state: "todo", rows: ["b"] },
    ];
    const rows = [
      { id: "a", name: "The `first`", system: "core", group: "Code" },
      { id: "b", group: "Code" },
    ];
    const tab = tabOf({ systems: [{ slug: "core", name: "Core", slot: 3 }], rows, ...building(stages) });
    assert.deepEqual([tab.kind, tab.key, tab.text], ["Tab", "tab/as-built/how-built", "How it was built"]);
    assert.deepEqual(keys(tab), [
      "how-built/lede",
      "how-built/facts",
      "how-built/rows",
      "how-built/legend/systems",
      "how-built/legend/stages",
      "how-built/legend/states",
      "how-built/legend/marks",
      "how-built/legend/matrix",
      "how-built/lines",
    ]);
    assert.equal(wordsOf(at("how-built/lede", tab)), "Each Row against the implementation stages that build it.");
    assert.deepEqual(keys(at("how-built/rows", tab)), [
      "how-built/head",
      "how-built/group/Code",
      "how-built/row/a",
      "how-built/row/b",
    ]);
    const group = at("how-built/group/Code", tab);
    assert.deepEqual(
      [group.kind, textOf(group), "role" in group ? group.role : ""],
      ["Text", "Code · 2 Rows", "heading"],
    );
    // The head: a Cell for each stage, which chooses it, with its name, its kind where it is one of two, and its look.
    const head = at("how-built/head", tab);
    assert.deepEqual([head.kind, textOf(head), head.subject], ["Row", "Row", undefined]);
    assert.deepEqual(
      keys(head).map((key) => {
        const cell = at(key, tab);
        return [cell.kind, key, textOf(cell), cell.subject, cell.action, cell.marks, lines(cell)];
      }),
      [
        [
          "Cell",
          "how-built/head/stage/S1",
          "S1",
          "stage:S1",
          { kind: "select", keys: ["stage:S1"] },
          undefined,
          ["The reader", "work ✓ done"],
        ],
        [
          "Cell",
          "how-built/head/stage/S2",
          "S2",
          "stage:S2",
          { kind: "select", keys: ["stage:S2"] },
          [{ kind: "FullPulse", tone: "accent" }],
          ["check ▶ in progress"],
        ],
        [
          "Cell",
          "how-built/head/stage/S3",
          "S3",
          "stage:S3",
          { kind: "select", keys: ["stage:S3"] },
          undefined,
          ["… to come"],
        ],
      ],
    );
    assert.deepEqual(
      elementsOf(at("how-built/head/stage/S1", tab))
        .slice(1)
        .map((element) => `${element.kind} ${element.key.slice("how-built/head/stage/S1".length)}`),
      ["Text /name", "Group /line", "Tag /line/kind", "Pill /line/state"],
    );
    // The Row of two stages has two Cells and its end, and none for the third stage; an id no Row has is passed over.
    const first = at("how-built/row/a", tab);
    assert.deepEqual(
      [first.kind, textOf(first), first.tone, first.subject, first.action],
      ["Row", "The first", "system-3", "row:a", { kind: "select", keys: ["row:a"] }],
    );
    assert.deepEqual(keys(first), ["how-built/row/a/stage/S1", "how-built/row/a/stage/S2", "how-built/row/a/end"]);
    assert.deepEqual(keys(at("how-built/row/b", tab)), ["how-built/row/b/stage/S3", "how-built/row/b/end"]);
    assert.ok(!elementsOf(tab).some(({ key }) => key.includes("ghost")));
    /** @param {string} key */
    const cellAt = (key) => {
      const cell = at(key, tab);
      return [cell.kind, textOf(cell), cell.tone, cell.state, cell.marks, cell.subject, cell.action, lines(cell)];
    };
    assert.deepEqual(cellAt("how-built/row/a/stage/S1"), [
      "Cell",
      "S1",
      "strong-neutral",
      undefined,
      undefined,
      "cell:a/S1",
      { kind: "select", keys: ["cell:a/S1", "row:a", "stage:S1"] },
      ["✓ done"],
    ]);
    // The mark of the stage at work stands on its Cells too, in the Cell's own tone.
    assert.deepEqual(cellAt("how-built/row/a/stage/S2"), [
      "Cell",
      "S2",
      "accent",
      undefined,
      [{ kind: "FullPulse" }],
      "cell:a/S2",
      { kind: "select", keys: ["cell:a/S2", "row:a", "stage:S2"] },
      ["▶ in progress"],
    ]);
    assert.deepEqual(cellAt("how-built/row/b/stage/S3"), [
      "Cell",
      "S3",
      undefined,
      "planned",
      undefined,
      "cell:b/S3",
      { kind: "select", keys: ["cell:b/S3", "row:b", "stage:S3"] },
      ["… to come"],
    ]);
    assert.equal(at("how-built/row/a/stage/S1/state", tab).kind, "Pill");
    // The last Cell: the Row's state, and how many stages touch it.
    const end = at("how-built/row/a/end", tab);
    assert.deepEqual(
      [end.kind, textOf(end), end.subject, lines(end)],
      ["Cell", "As built", undefined, ["▶ in progress", "2 stages"]],
    );
    assert.deepEqual(keys(end), ["how-built/row/a/end/state", "how-built/row/a/end/count"]);
    assert.deepEqual(lines(at("how-built/row/b/end", tab)), ["… pending", "1 stage"]);
    assert.deepEqual(lines(at("how-built/facts", tab)), [
      "3 stages × 2 Rows",
      "1 Row built across two stages or more",
      "every Row to be built is named by a stage",
    ]);
    assert.deepEqual(keys(at("how-built/facts", tab)), [
      "how-built/facts/size",
      "how-built/facts/several",
      "how-built/facts/none",
    ]);
    // While the run waits, the stage at work carries the Ring alone.
    const waiting = tabOf({ rows, wip: { step: "halted", resume: "implementation", stages } });
    assert.deepEqual(at("how-built/head/stage/S2", waiting).marks, [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(at("how-built/row/a/stage/S2", waiting).marks, [{ kind: "Ring" }]);
    // The inspector has an entry for each stage and for each Cell drawn, Row by Row.
    const board = boardOf({ rows, ...building(stages) });
    assert.deepEqual(
      [...stageEntries(board), ...cellEntries(board)].map(({ subject }) => subject),
      ["stage:S1", "stage:S2", "stage:S3", "cell:a/S1", "cell:a/S2", "cell:b/S3"],
    );
    assert.deepEqual(stageEntries(boardOf({ kind: "tracking", ...building(stages) })), []);
    assert.deepEqual(cellEntries(boardOf({ kind: "tracking", rows, ...building(stages) })), []);
  });

  it("says of a stage that it was not finished when the run ended", () => {
    const stages = [
      { id: "S1", state: "done", rows: ["a"] },
      { id: "S2", state: "current", rows: ["a"] },
      { id: "S3", state: "todo", rows: ["a"] },
    ];
    const rows = [{ id: "a" }];
    /** @param {object} fields  @returns each stage's Pill in the head and in the Row, and the marks of its head */
    const looks = (fields) => {
      const tab = tabOf({ rows, ...fields });
      return ["S1", "S2", "S3"].map((id) => [
        wordsOf(at(`how-built/head/stage/${id}/line/state`, tab)),
        wordsOf(at(`how-built/row/a/stage/${id}/state`, tab)),
        at(`how-built/row/a/stage/${id}`, tab).state,
        at(`how-built/head/stage/${id}`, tab).marks,
      ]);
    };
    const mark = [{ kind: "FullPulse", tone: "accent" }];
    // On a run that goes on, the stages stand as they are.
    assert.deepEqual(looks(building(stages)), [
      ["✓ done", "✓ done", undefined, undefined],
      ["▶ in progress", "▶ in progress", undefined, mark],
      ["… to come", "… to come", "planned", undefined],
    ]);
    // On one that landed, and on one that was stopped, the stage at work and the one to come were not finished, and
    // none is at work.
    const ended = [
      ["✓ done", "✓ done", undefined, undefined],
      ["… not finished when the run ended", "… not finished when the run ended", "planned", undefined],
      ["… not finished when the run ended", "… not finished when the run ended", "planned", undefined],
    ];
    assert.deepEqual(looks({ status: "built", ...building(stages) }), ended);
    assert.deepEqual(looks({ wip: { step: "cancelled", stages } }), ended);
    // The Legend explains it, and the entries of the stage and of the Cell say it.
    const landed = tabOf({ rows, status: "built", ...building(stages) });
    assert.deepEqual(lines(at("how-built/legend/stages", landed)), [
      "✓ done, a work stage finished (a check with no result recorded reads so too)",
      "… not finished when the run ended, a stage not finished when the run ended",
    ]);
    assert.deepEqual(keys(at("how-built/legend/stages", landed)), [
      "how-built/legend/stages/done",
      "how-built/legend/stages/stopped",
    ]);
    assert.ok(!keys(landed).includes("how-built/legend/marks"));
    const [, second] = stageEntries(boardOf({ rows, status: "built", ...building(stages) }));
    assert.equal(
      wordsOf(at("about/stage/S2/line", ...(second?.children ?? []))),
      "Stage S2 … not finished when the run ended",
    );
  });

  it("counts the Rows to be built that no stage names", () => {
    const leave = { kind: "leave", statements: [{ text: "It stays." }] };
    const rows = [
      { id: "kept", verdict: leave },
      { id: "gone", asBuilt: { state: "dropped" } },
      { id: "moved", asBuilt: { state: "deferred" } },
      { id: "open" },
      { id: "named" },
    ];
    const stages = [{ id: "S1", state: "done", rows: ["named"] }];
    const tab = tabOf({ rows, ...building(stages) });
    // Of five Rows one is to be built and named by no stage; the three that are left, dropped or deferred are not
    // counted.
    assert.deepEqual(lines(at("how-built/facts", tab)), [
      "1 stage × 5 Rows",
      "0 Rows built across two stages or more",
      "1 Row to be built that no stage names",
    ]);
    // What its end says of a Row no stage touches: no stage, left for later, or nothing.
    assert.deepEqual(
      rows.map(({ id }) => [id, keys(at(`how-built/row/${id}/end`, tab)), lines(at(`how-built/row/${id}/end`, tab))]),
      [
        ["kept", ["how-built/row/kept/end/state", "how-built/row/kept/end/left"], ["… pending", "left for later"]],
        ["gone", ["how-built/row/gone/end/state"], ["✕ dropped"]],
        ["moved", ["how-built/row/moved/end/state"], ["→ deferred"]],
        ["open", ["how-built/row/open/end/state", "how-built/row/open/end/none"], ["… pending", "no stage"]],
        ["named", ["how-built/row/named/end/state", "how-built/row/named/end/count"], ["… pending", "1 stage"]],
      ],
    );
    assert.deepEqual(
      ["how-built/row/open/end/none", "how-built/row/kept/end/left"].map((key) => at(key, tab).kind),
      ["Tag", "Tag"],
    );
    assert.deepEqual(lines(at("how-built/legend/matrix", tab)), [
      "no Cell of a stage in a Row: the stage does not touch it",
      "<n> stages, how many touch the Row",
      "no stage, a Row to be built that no stage names",
      "left for later, a Row its verdict leaves as is",
    ]);
    assert.deepEqual(keys(at("how-built/legend/matrix", tab)), [
      "how-built/legend/matrix/empty",
      "how-built/legend/matrix/count",
      "how-built/legend/matrix/none",
      "how-built/legend/matrix/left",
    ]);
    // With every Row to be built named, the line says so, and the two Tags have no entry.
    const all = tabOf({ rows: [{ id: "named" }], ...building(stages) });
    assert.equal(wordsOf(at("how-built/facts/none", all)), "every Row to be built is named by a stage");
    assert.deepEqual(keys(at("how-built/legend/matrix", all)), [
      "how-built/legend/matrix/empty",
      "how-built/legend/matrix/count",
    ]);
  });

  it("tells a stage with no id from one whose id is its number", () => {
    const stages = [
      { id: "2", state: "done", rows: ["a"] },
      { state: "todo", rows: ["a"] },
    ];
    const rows = [{ id: "a" }];
    const fields = { rows, ...building(stages) };
    const tab = tabOf(fields);
    // Both are named 2 on the board; the one with no id is known by its place, in its keys and where it is chosen.
    assert.deepEqual(
      keys(at("how-built/head", tab)).map((key) => [key, textOf(at(key, tab)), at(key, tab).subject]),
      [
        ["how-built/head/stage/2", "2", "stage:2"],
        ["how-built/head/stage-at/2", "2", "stage:at/2"],
      ],
    );
    assert.deepEqual(
      keys(at("how-built/row/a", tab)).map((key) => [key, at(key, tab).subject, at(key, tab).action]),
      [
        ["how-built/row/a/stage/2", "cell:a/2", { kind: "select", keys: ["cell:a/2", "row:a", "stage:2"] }],
        ["how-built/row/a/stage-at/2", "cell:a/at/2", { kind: "select", keys: ["cell:a/at/2", "row:a", "stage:at/2"] }],
        ["how-built/row/a/end", undefined, undefined],
      ],
    );
    const board = boardOf(fields);
    assert.deepEqual(
      stageEntries(board).map(({ children = [], subject, text }) => [subject, text, children[0]?.key]),
      [
        ["stage:2", "Stage 2", "about/stage/2/line"],
        ["stage:at/2", "Stage 2", "about/stage/at/2/line"],
      ],
    );
    assert.deepEqual(
      cellEntries(board).map(({ children = [], subject, text }) => [subject, text, children[0]?.key]),
      [
        ["cell:a/2", "a · stage 2", "about/cell/a/2/state"],
        ["cell:a/at/2", "a · stage 2", "about/cell/a/at/2/state"],
      ],
    );
    assert.deepEqual(stagesOf(fields), ["Its stages · 2", "✓ done Stage 2", "… to come Stage 2"]);
    const part = stagesPart("about/row/a/stages", rowIn(board), board);
    assert.deepEqual(keys(part), ["about/row/a/stages/stage/2", "about/row/a/stages/stage-at/2"]);
    // The entry of a stage: what it is, what it establishes, what it reported, its times, its place in the plan and
    // its Rows.
    const whole = {
      id: "S1",
      name: "The `reader`",
      kind: "work",
      state: "done",
      brief: "It reads.",
      report: "It read.",
      started: "2027-01-01T10:00:00Z",
      finished: "2027-01-01T11:00:00Z",
      ref: "plan.md#s1",
      rows: ["a", "ghost", "a"],
    };
    const late = { id: "S2", state: "done", late: true, report: "Late." };
    const coming = { id: "S3", state: "todo", report: "Not said yet.", rows: ["a"] };
    const atWork = { id: "S4", kind: "check", state: "current" };
    const entries = stageEntries(boardOf({ rows, ...building([whole, late, coming, atWork]) }));
    assert.deepEqual(
      entries.map(({ children = [], text }) => [text, children.map((child) => `${child.key}: ${wordsOf(child)}`)]),
      [
        [
          "The reader",
          [
            "about/stage/S1/line: Stage S1 work ✓ done",
            "about/stage/S1/brief: What it establishes It reads.",
            "about/stage/S1/report: At its end It read.",
            "about/stage/S1/started: started 2027-01-01T10:00:00Z",
            "about/stage/S1/finished: finished 2027-01-01T11:00:00Z",
            "about/stage/S1/ref: in the plan plan.md#s1",
            "about/stage/S1/rows: Touched 2 Rows ◑ partially built a ghost",
          ],
        ],
        [
          "Stage S2",
          [
            "about/stage/S2/line: Stage S2 ✓ done · time not recorded",
            "about/stage/S2/report: At its end Late.",
            "about/stage/S2/finished: finished time not recorded",
            "about/stage/S2/rows: Touched 0 Rows No Row named.",
          ],
        ],
        [
          "Stage S3",
          ["about/stage/S3/line: Stage S3 … to come", "about/stage/S3/rows: Will touch 1 Row ◑ partially built a"],
        ],
        [
          "Stage S4",
          ["about/stage/S4/line: Stage S4 check ▶ in progress", "about/stage/S4/rows: Touches 0 Rows No Row named."],
        ],
      ],
    );
    const [first] = entries;
    const held = (first?.children ?? []).flatMap(elementsOf);
    assert.deepEqual(
      held.filter(({ key }) => key.startsWith("about/stage/S1/line/")).map(({ key, kind }) => `${kind} ${key}`),
      ["Label about/stage/S1/line/name", "Tag about/stage/S1/line/kind", "Pill about/stage/S1/line/state"],
    );
    const name = at("about/stage/S1/rows/row/a/name", ...(first?.children ?? []));
    assert.deepEqual([name.subject, name.action], ["row:a", { kind: "select", keys: ["row:a"] }]);
    assert.equal(at("about/stage/S1/rows/row/ghost/name", ...(first?.children ?? [])).subject, undefined);
  });

  it("says in a Cell's entry what the stage did there", () => {
    const rows = [{ id: "a", name: "The `first`" }];
    const stages = [
      { id: "S1", name: "The `reader`", state: "done", rows: ["a"] },
      { id: "S2", kind: "check", state: "done", result: "passed", rows: ["a"] },
      { id: "S3", kind: "check", state: "done", result: "failed", rows: ["a"] },
      { id: "S4", kind: "check", state: "done", rows: ["a"] },
      { id: "S5", state: "current", rows: ["a"] },
      { id: "S6", state: "todo", rows: ["a"] },
    ];
    assert.deepEqual(sentences({ rows, ...building(stages) }), [
      ["cell:a/S1", "The first · stage S1", "Stage S1 worked on this Row and is finished."],
      ["cell:a/S2", "The first · stage S2", "Stage S2, a check, covered this Row and passed."],
      ["cell:a/S3", "The first · stage S3", "Stage S3, a check, covered this Row and failed."],
      // A check with no result recorded reads as a stage that is finished.
      ["cell:a/S4", "The first · stage S4", "Stage S4 worked on this Row and is finished."],
      ["cell:a/S5", "The first · stage S5", "Stage S5 is working on this Row now."],
      ["cell:a/S6", "The first · stage S6", "Stage S6 will work on this Row."],
    ]);
    // While the run waits, the stage at work was working when it stopped.
    const waiting = sentences({ rows, wip: { step: "halted", resume: "implementation", stages } });
    assert.deepEqual(waiting[4], [
      "cell:a/S5",
      "The first · stage S5",
      "Stage S5 was working on this Row when the run stopped to wait on you.",
    ]);
    // Once the run has ended, the stage at work and the one to come were not finished.
    const ended = sentences({ rows, status: "built", ...building(stages) });
    assert.deepEqual(
      ended.slice(4).map(([, , words]) => words),
      [
        "Stage S5 was to work on this Row; it was not finished when the run ended.",
        "Stage S6 was to work on this Row; it was not finished when the run ended.",
      ],
    );
    // The entry: the stage's Pill, the sentence, the stage, which is chosen there, and the Row with its state.
    const [first] = cellEntries(boardOf({ rows, ...building(stages) }));
    const children = first?.children ?? [];
    assert.deepEqual(
      children.map((child) => [child.kind, child.key, wordsOf(child)]),
      [
        ["Pill", "about/cell/a/S1/state", "✓ done"],
        ["Text", "about/cell/a/S1/words", "Stage S1 worked on this Row and is finished."],
        ["Group", "about/cell/a/S1/stage", "The reader"],
        ["Group", "about/cell/a/S1/row", "▶ in progress The first"],
      ],
    );
    const stage = at("about/cell/a/S1/stage/name", ...children);
    assert.deepEqual([stage.subject, stage.action], ["stage:S1", { kind: "select", keys: ["stage:S1"] }]);
    const row = at("about/cell/a/S1/row/name", ...children);
    assert.deepEqual([row.subject, row.action], ["row:a", { kind: "select", keys: ["row:a"] }]);
    assert.equal(at("about/cell/a/S1/row/state", ...children).kind, "Pill");
  });

  it("says in a Row's entry which stages touch it, or why none does", () => {
    const leave = { kind: "leave", statements: [{ text: "It stays." }] };
    const rows = [
      { id: "a" },
      { id: "open" },
      { id: "kept", verdict: leave },
      { id: "gone", asBuilt: { state: "dropped" } },
    ];
    const stages = [
      { id: "S1", name: "The `reader`", state: "done", rows: ["a"] },
      { id: "S2", state: "todo", rows: ["a"] },
      { id: "S3", state: "todo" },
    ];
    const fields = { rows, ...building(stages) };
    // Two stages touch it: a line for each, the stage's name choosing it.
    assert.deepEqual(stagesOf(fields), ["Its stages · 2", "✓ done The reader", "… to come Stage S2"]);
    const board = boardOf(fields);
    const part = stagesPart("about/row/a/stages", rowIn(board), board);
    assert.deepEqual(
      [part?.kind, part?.key, part?.open, keys(part)],
      ["Disclosure", "about/row/a/stages", true, ["about/row/a/stages/stage/S1", "about/row/a/stages/stage/S2"]],
    );
    const name = at("about/row/a/stages/stage/S1/name", part);
    assert.deepEqual([name.subject, name.action], ["stage:S1", { kind: "select", keys: ["stage:S1"] }]);
    assert.equal(at("about/row/a/stages/stage/S1/state", part).kind, "Pill");
    // None touches it: to be built and named by none, left for later, and neither.
    assert.deepEqual(stagesOf(fields, "open"), [
      "Its stages · 0",
      "No stage names this Row: it is to be built, and the stage list does not say where.",
    ]);
    assert.deepEqual(stagesOf(fields, "kept"), ["Its stages · 0", "Left for later: its verdict leaves it as is."]);
    assert.deepEqual(stagesOf(fields, "gone"), ["Its stages · 0", "Not built here: not built, with the reason."]);
    const none = stagesPart("about/row/open/stages", rowIn(board, "open"), board);
    assert.deepEqual(keys(none), ["about/row/open/stages/none"]);
    // No stage is recorded: the sentence that stands in place of the Rows by stage.
    assert.deepEqual(stagesOf({ rows, wip: { step: "plan" } }), [
      "Its stages · 0",
      "The stages arrive with the plan's stage table when the branch is cut; each Row is then drawn against them here.",
    ]);
    // A tracking issue's units have their stages on their own boards.
    assert.equal(stagesOf({ kind: "tracking", rows: [{ id: "a", unit: {} }], ...building(stages) }), undefined);
  });

  it("says which of four things holds where no stage is recorded", () => {
    const arrive =
      "The stages arrive with the plan's stage table when the branch is cut; each Row is then drawn against them here.";
    const before = "The run ended before its branch was cut, so no stage was recorded to draw the Rows against.";
    const yet =
      "No implementation stage is recorded yet: the run's stages reach the board with its stage reports, and each " +
      "Row is then drawn against them here.";
    const none =
      "No implementation stage is recorded on this board, so there is nothing to draw the Rows against: its run " +
      "recorded none (a board from before stages were recorded, or a plan with no stages).";
    /** @param {object} fields */
    const words = (fields) => {
      const tab = tabOf({ rows: [{ id: "a" }], ...fields });
      assert.deepEqual(keys(tab), ["how-built/lede", "how-built/none", "how-built/lines"], JSON.stringify(fields));
      return wordsOf(at("how-built/none", tab));
    };
    const visited = { history: { implementation: [{}] } };
    // The branch is not cut, and the run goes on, was stopped, or landed.
    assert.equal(words({ wip: { step: "plan" } }), arrive);
    assert.equal(words({}), arrive);
    assert.equal(words({ wip: { step: "cancelled" } }), before);
    assert.equal(words({ status: "abandoned", wip: { step: "plan" } }), before);
    assert.equal(words({ status: "built", wip: { step: "plan" } }), none);
    // The branch is cut by each of three things: the board names a branch, its run stands at the implementation or
    // after it, or its history holds a visit to the implementation.
    assert.equal(words({ branch: "feat/x", wip: { step: "plan" } }), yet);
    assert.equal(words({ wip: { step: "implementation" } }), yet);
    assert.equal(words({ wip: { step: "qa" } }), yet);
    assert.equal(words({ wip: { step: "plan", ...visited } }), yet);
    // A history that names the step with no visit, and a visit to another step, cut none.
    assert.equal(words({ wip: { step: "plan", history: { implementation: [] } } }), arrive);
    assert.equal(words({ wip: { step: "plan", history: { plan: [{}] } } }), arrive);
    // Cut, and the run is over.
    assert.equal(words({ branch: "feat/x", wip: { step: "cancelled" } }), none);
    assert.equal(words({ wip: { step: "cancelled", ...visited } }), none);
    assert.equal(words({ branch: "feat/x", status: "built" }), none);
    assert.equal(at("how-built/none", tabOf({})).kind, "Text");
  });
});
