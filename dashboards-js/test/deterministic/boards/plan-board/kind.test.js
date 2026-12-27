// Holds that the issue board's kind gives the same tree for the same data: the expected document of each fixture board,
// byte for byte, from its data once and again, frozen, and with its fields in another order; and that an entry more in
// a list, or a run gone on to its next step, leaves every key as it was but those of what is no longer said.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { planBoard } from "../../../../src/boards/plan-board/kind.js";
import { expectedForm, fixtureBoards } from "../../../gating/boards/support.js";
import { frozen, keysOf, reversed } from "../support.js";

/**
 * The fields of a board's data that the test of the kept keys reads.
 * @typedef {{
 *   readonly rows: readonly { readonly options?: readonly object[] }[];
 *   readonly wip: {
 *     readonly step: string;
 *     readonly since: string;
 *     readonly current?: readonly string[];
 *     readonly event?: object;
 *     readonly plan?: object;
 *     readonly detail?: string;
 *     readonly stages?: readonly object[];
 *     readonly qa: readonly object[];
 *     readonly history: Readonly<Record<string, readonly object[]>>;
 *   };
 * }} Data
 */

const BOARDS = fixtureBoards("plan-board");

/** @param {readonly unknown[]} documents */
function textOf(documents) {
  const made = planBoard.makeTree(documents);
  assert.ok(made.success);
  return expectedForm(made.value);
}

/**
 * The data of the fixture board whose key ends as given.
 * @param {string} name
 * @returns {Data}
 */
function dataOf(name) {
  const board = BOARDS.find(({ key }) => key.endsWith(`/${name}/plan.json`));
  assert.ok(board !== undefined, name);
  return /** @type {Data} */ (board.documents()[0]);
}

/**
 * The keys of a board that stand no more in another.
 * @param {object} first
 * @param {object} second
 * @returns {readonly string[]}
 */
function lostIn(first, second) {
  const before = keysOf(JSON.parse(textOf([first])));
  assert.ok(before.length > 0);
  const after = new Set(keysOf(JSON.parse(textOf([second]))));
  return before.filter((key) => !after.has(key));
}

describe("src/boards/plan-board/kind.js", () => {
  for (const { key, documents, expectedText } of BOARDS) {
    it(`gives the expected document of ${key}, byte for byte, each time`, () => {
      assert.ok(textOf(documents()) === expectedText(), "the first time");
      assert.ok(textOf(documents()) === expectedText(), "the second time");
    });

    it(`gives the expected document of ${key} from frozen data, and from data with its fields reversed`, () => {
      assert.ok(textOf(documents().map(frozen)) === expectedText(), "frozen");
      assert.ok(textOf(documents().map(reversed)) === expectedText(), "reversed");
    });
  }

  it("keeps every key when a list gains an entry, and when the run goes on", () => {
    const listed = dataOf("61-list-order");
    const { rows, wip } = listed;
    const option = { id: "one-more", name: "One more", verdict: "declined" };
    const grown = {
      ...listed,
      rows: [
        ...rows.map((row, index) => (index === 0 ? { ...row, options: [...(row.options ?? []), option] } : row)),
        { id: "one-more", name: "One more" },
      ],
      wip: {
        ...wip,
        stages: [...(wip.stages ?? []), { id: "S99", name: "One more", state: "todo" }],
        qa: [...wip.qa, { pass: 1, verdict: "running" }],
      },
    };
    assert.deepEqual(lostIn(listed, grown), []);

    const planned = dataOf("17-read-twice");
    const { current, detail, event, plan, since, step, ...held } = planned.wip;
    assert.deepEqual([step, since], ["plan", "2027-03-11T13:00:00Z"]);
    const ended = "2027-03-12T09:00:00Z";
    const visit = { since, ended, endedBy: "plan-accepted", to: "branch", current, detail, event, plan };
    const gone = {
      ...planned,
      wip: { ...held, step: "branch", since: ended, updated: ended, history: { ...held.history, plan: [visit] } },
    };
    const lost = lostIn(planned, gone);
    // The first Tab holds the step the run is at, and a Legend explains only what is drawn.
    assert.deepEqual(
      lost.filter((key) => !key.startsWith("wip/now/") && !key.includes("/legend/")),
      [
        // How the visit's end was known, while it ran.
        "tile/timeline/visit/plan/2027-03-11T13:00:00Z/end/how",
        // That no step had yet built what the Tile counts.
        "tile/built/tracer",
      ],
    );
  });
});
