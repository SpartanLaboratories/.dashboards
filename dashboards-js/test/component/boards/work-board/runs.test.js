// Holds src/boards/work-board/runs.js: what the Tab Runs holds and in which order.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { flowModel } from "../../../../src/boards/flow.js";
import { flowItems } from "../../../../src/boards/runs/items.js";
import { runsTab } from "../../../../src/boards/work-board/runs.js";
import { boardOf } from "../runs/models.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";

/** @param {object} [fields] */
function tabOf(fields) {
  const { model, forest, place } = boardOf(fields);
  return runsTab(model, forest, flowModel(flowItems(model.rows), model.generated?.day ?? model.asOf?.day), place);
}

describe("src/boards/work-board/runs.js", () => {
  it("holds its heading, its lede, the flow, the tree and its Legends in order", () => {
    const tab = tabOf({ rows: [{ issue: 1, status: "building", chain: { units: [{ n: 1 }] } }, { issue: 2 }] });
    assert.deepEqual(keys(tab), [
      "runs/heading",
      "runs/lede",
      "flow",
      "runs/tree",
      "runs/units",
      "runs/legend/states",
    ]);
    assert.deepEqual(lines(tab).slice(0, 2), [
      "Every run, as a tree of its sub-issue chain in landing order, then the rest by age",
      "Regenerated at each landing, so it may lag; a run's live state is on its own board.",
    ]);
    assert.equal(
      wordsOf(at("runs/lede", tabOf({ live: {} }))),
      "Each run read from its freshest board across the worktrees; regenerated at every event, never committed.",
    );
    const { children, ...own } = tab;
    assert.deepEqual(own, { kind: "Tab", key: "tab/runs", text: "Runs" });
  });

  it("says so where no run is recorded, the tracker's issues still drawn", () => {
    assert.deepEqual(keys(tabOf()), ["runs/heading", "runs/lede", "runs/none"]);
    assert.equal(wordsOf(at("runs/none", tabOf())), "No runs recorded yet.");
    const tab = tabOf({ roadmap: [{ issue: 5, state: "OPEN" }] });
    assert.deepEqual(keys(tab), ["runs/heading", "runs/lede", "runs/tree", "runs/none", "runs/legend/states"]);
  });

  it("draws no flow for a board with no Row", () => {
    const tab = tabOf({ roadmap: [{ issue: 5, state: "OPEN" }], generated: "2027-03-12" });
    assert.ok(!keys(tab).includes("flow"));
    assert.ok(keys(tabOf({ rows: [{ issue: 1 }], generated: "2027-03-12" })).includes("flow"));
  });

  it("gives each element a key of its own", () => {
    const rows = [{ issue: 1, waitsOn: [{ issue: 2 }, { issue: 2, repo: "o/lib" }] }, { issue: 2, parent: 1 }];
    const all = elementsOf(tabOf({ rows, roadmap: [{ issue: 1, items: [{ issue: 2, repo: "o/lib" }] }] }));
    assert.equal(new Set(all.map(({ key }) => key)).size, all.length);
  });
});
