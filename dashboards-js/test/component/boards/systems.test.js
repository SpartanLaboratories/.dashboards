// Holds src/boards/systems.js: a system by its slug and its tone, the entries of the systems' colours and the Legend
// they stand in.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Group } from "../../../src/elements/elements.js";
import { systemEntries, systemOf, systemTone, systemsLegend } from "../../../src/boards/systems.js";
import { modelOf } from "./runs/models.js";
import { keys, lines } from "./trees.js";

const KEY = "legend/systems";

describe("src/boards/systems.js", () => {
  it("explains the systems' colours, the names of one in the order they were drawn", () => {
    assert.equal(systemsLegend(KEY, modelOf(), [], false), undefined);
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
    const legend = systemsLegend(KEY, modelOf({ systems, rows }), slugs, true);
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
    assert.equal(systemsLegend("k", model, [], false), undefined);
  });

  it("explains the archived mark where a Row has it, whatever the slugs", () => {
    const model = modelOf({ rows: [{ issue: 1, system: "a", systemArchived: true }] });
    assert.deepEqual(keys(systemsLegend("k", model, [], true)), ["k/archived"]);
  });

  it("gives a system its slot's tone", () => {
    assert.equal(systemTone(undefined), "neutral");
    assert.equal(systemTone({ slug: "a" }), "neutral");
    assert.deepEqual(
      [0, 1, 12, 13].map((slot) => systemTone({ slug: "a", slot })),
      ["neutral", "system-1", "system-12", "neutral"],
    );
    assert.equal(systemTone({ slug: "a", slot: 1, status: "archived" }), "neutral");
    assert.equal(systemTone({ slug: "a", slot: 1, top: "internal tooling" }), "plain");
    assert.equal(systemTone({ slug: "a", slot: 1, name: "Internal Tooling" }), "plain");
    assert.equal(systemTone({ slug: "a", slot: 1, name: "Internal Tooling", top: "Vault" }), "system-1");
  });

  it("finds a system by its slug", () => {
    const model = { systems: [{ slug: "a", name: "A" }] };
    assert.deepEqual(systemOf(model, "a"), { slug: "a", name: "A" });
    assert.equal(systemOf(model, "b"), undefined);
    assert.equal(systemOf(model, undefined), undefined);
  });

  it("adds the archived entry where it is told to", () => {
    const model = { systems: [{ slug: "a", name: "A", slot: 1 }] };
    assert.deepEqual(keys(systemsLegend("k", model, ["a"], true)), ["k/system-1", "k/archived"]);
    assert.deepEqual(keys(systemsLegend("k", model, ["a"], false)), ["k/system-1"]);
  });
});
