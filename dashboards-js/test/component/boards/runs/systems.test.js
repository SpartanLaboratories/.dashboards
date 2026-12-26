// Holds src/boards/runs/systems.js: the entries of the systems' colours and the Legend they stand in.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Group } from "../../../../src/elements/elements.js";
import { systemEntries, systemsLegend } from "../../../../src/boards/runs/systems.js";
import { keys, lines, modelOf } from "./models.js";

const KEY = "legend/systems";

describe("src/boards/runs/systems.js", () => {
  it("explains the systems' colours, the names of one in the order they were drawn", () => {
    assert.equal(systemsLegend(KEY, modelOf(), []), undefined);
    const systems = [
      { slug: "a", name: "A", slot: 2 },
      { slug: "b", name: "b", top: "B", slot: 2 },
      { slug: "c", name: "C", slot: 10 },
      { slug: "d", name: "Internal Tooling" },
      { slug: "e", name: "E", slot: 1 },
      { slug: "f", slot: 3 },
      { slug: "g", name: "G", slot: 4 },
    ];
    const slugs = ["d", "c", "b", "a", "b", "gone", "e", "f"];
    const rows = [
      { system: "d" },
      { system: "c" },
      { system: "b" },
      { system: "a" },
      { system: "b" },
      { system: "gone" },
      { system: "g", systemArchived: true },
    ].map((row, index) => ({ issue: index + 1, ...row }));
    const legend = systemsLegend(KEY, modelOf({ systems, rows }), slugs);
    assert.equal(legend?.text, "Systems");
    assert.deepEqual(lines(legend), [
      "E",
      "B, A",
      "f",
      "C",
      "Internal Tooling",
      "no system colour",
      "⊟ archived, its system is archived: no longer developed, no colour of its own",
    ]);
    assert.deepEqual(keys(legend), [
      "legend/systems/system-1",
      "legend/systems/system-2",
      "legend/systems/system-3",
      "legend/systems/system-10",
      "legend/systems/plain",
      "legend/systems/neutral",
      "legend/systems/archived",
    ]);
  });
  it("writes words before each colour's names", () => {
    const model = modelOf({ systems: [{ slug: "a", name: "A", slot: 2 }] });
    const words = { none: "no system recorded", before: "x: " };
    const entries = Group({ key: "test", children: systemEntries("k", model, ["a", undefined], words) });
    assert.deepEqual(keys(entries), ["k/system-2", "k/neutral"]);
    assert.deepEqual(lines(entries), ["x: A", "x: no system recorded"]);
  });

  it("gives no Legend for nothing", () => {
    const model = modelOf({ rows: [{ issue: 1 }] });
    assert.deepEqual(systemEntries("k", model, [], { none: "none" }), []);
    assert.equal(systemsLegend("k", model, []), undefined);
  });

  it("explains the archived mark where a Row has it, whatever the slugs", () => {
    const model = modelOf({ rows: [{ issue: 1, system: "a", systemArchived: true }] });
    assert.deepEqual(keys(systemsLegend("k", model, [])), ["k/archived"]);
  });
});
