// Holds src/boards/plan-board/chain.js: the counts of a tracking issue's units, whether its chain is planned, done,
// closed or stopped, the words of a unit at work, and a step per unit counted.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { chainOf, chainSteps } from "../../../../src/boards/plan-board/chain.js";
import { boardOf } from "./models.js";

/**
 * A unit's Row.
 * @param {string} id
 * @param {number} n
 * @param {object} [fields]  the Row's
 * @param {object} [unit]  its unit's
 */
const unit = (id, n, fields = {}, unit = {}) => ({ id, unit: { n, issue: 10 + n, ...unit }, ...fields });

/** @param {string} state */
const built = (state) => ({ asBuilt: { state } });

const ROWS = [
  unit("a", 1, built("landed")),
  unit("b", 2, built("dropped")),
  unit("c", 3, built("deferred")),
  unit("d", 4, { verdict: { kind: "leave", summary: "later" } }),
  unit("e", 5, built("complete")),
  unit("f", 6),
  { id: "x" },
];

/** @param {object} fields */
const chain = (fields) => chainOf(boardOf({ kind: "tracking", ...fields }));

describe("src/boards/plan-board/chain.js", () => {
  it("counts a tracking board's units", () => {
    const { counted, total, landed, dropped, deferred, left, complete } = chain({ rows: ROWS });
    assert.deepEqual([total, landed, dropped, deferred, left, complete], [3, 1, 1, 1, 1, 1]);
    assert.deepEqual(
      counted.map(({ id }) => id),
      ["a", "e", "f"],
    );
  });

  it("says when the chain is planned, done, closed and stopped", () => {
    /** @param {object} fields */
    const flags = (fields) => {
      const { closed, done, planned, stopped = false } = chain(fields);
      return Object.entries({ closed, done, planned, stopped }).flatMap(([name, is]) => (is ? [name] : []));
    };
    const pending = [unit("a", 1), unit("b", 2)];
    assert.deepEqual(flags({ rows: pending }), ["planned"]);
    assert.deepEqual(flags({}), ["planned"]);
    assert.deepEqual(flags({ rows: ROWS }), []);
    assert.deepEqual(flags({ rows: [unit("a", 1, built("landed"))] }), ["done"]);
    assert.deepEqual(flags({ rows: [unit("a", 1, built("landed"))], status: "abandoned" }), ["done"]);
    assert.deepEqual(flags({ rows: pending, wip: { step: "implementation", current: ["a.asBuilt"] } }), []);
    assert.deepEqual(flags({ rows: pending, status: "built" }), ["done"]);
    assert.deepEqual(flags({ rows: pending, status: "built", closed: { at: "2026-10-01" } }), ["closed", "done"]);
    assert.deepEqual(flags({ rows: pending, status: "abandoned" }), ["stopped"]);
  });

  it("gives each unit at work its words", () => {
    /** @param {object} live */
    const mirrored = (live) => {
      const wip = { step: "implementation", current: ["a.asBuilt"] };
      return chain({ wip, rows: [unit("a", 1, {}, { live })] }).current.map(({ issue, words }) => [issue, words]);
    };
    assert.deepEqual(mirrored({ step: "halted", resume: "plan" }), [[11, "waiting on you"]]);
    assert.deepEqual(mirrored({ step: "escalated" }), [[11, "escalated"]]);
    assert.deepEqual(mirrored({ step: "cancelled" }), [[11, "run cancelled"]]);
    assert.deepEqual(mirrored({ step: "plan" }), [[11, "in progress (Plan)"]]);
    assert.deepEqual(mirrored({ detail: "x" }), [[11, "in progress"]]);
    const reading = { status: "halted", step: "plan" };
    const read = chain({ rows: [unit("a", 1, {}, { reading }), unit("b", 2, {}, { prior: "in-progress" })] });
    assert.deepEqual(
      read.current.map(({ words }) => words),
      ["waiting on you"],
    );
    for (const more of [{}, { reading }]) {
      const prior = unit("a", 1, built("in-progress"), { prior: "in-progress", ...more });
      assert.deepEqual(
        chain({ rows: [prior] }).current.map(({ words }) => words),
        ["in progress"],
      );
    }
  });

  it("names the unit up next, with what blocks it", () => {
    const second = { id: "b", unit: { n: 2, slug: "second", blockedBy: [11, { unit: 1 }] } };
    const { next } = chain({ rows: [unit("a", 1), second], wip: { step: "implementation", next: "b" } });
    assert.deepEqual(next, { n: 2, slug: "b", blockedBy: [{ issue: 11 }], words: "in progress" });
    const elsewhere = chain({ rows: [{ id: "a", unit: { issue: "o/lib#5" } }], wip: { next: "a" } });
    assert.deepEqual(elsewhere.next, { issue: 5, repo: "o/lib", blockedBy: [], words: "in progress" });
  });

  it("draws a step per counted unit", () => {
    const board = boardOf({
      kind: "tracking",
      wip: { step: "implementation", current: ["f.asBuilt"] },
      rows: [...ROWS, unit("g", 7)],
    });
    const bar = chainSteps("k", board, ({ id }) => `unit ${id}`);
    assert.deepEqual(bar?.steps, [
      { key: "k/a", text: "unit a", status: "done" },
      { key: "k/e", text: "unit e", status: "current" },
      { key: "k/f", text: "unit f", status: "current" },
      { key: "k/g", text: "unit g" },
    ]);
    const read = [unit("a", 1, {}, { reading: { status: "halted" } })];
    /** @param {string} [status] */
    const statusIn = (status) =>
      chainSteps("k", boardOf({ kind: "tracking", rows: read, ...(status && { status }) }), () => "a")?.steps[0]
        ?.status;
    assert.deepEqual([statusIn(), statusIn("built"), statusIn("abandoned")], ["current", undefined, undefined]);
    assert.equal(
      chainSteps("k", boardOf({ kind: "tracking" }), () => ""),
      undefined,
    );
  });
});
