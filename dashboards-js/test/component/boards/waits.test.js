// Holds src/boards/waits.js: what waits on what among the nodes it is handed, how far out each stands, the tracks
// round a centre and the same as a list, and the Legend of the classes drawn.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { reach, tracksOf, waitsGraph, waitsLegend, waitsList, waitsOrbit } from "../../../src/boards/waits.js";
import { at, keys, lines, wordsOf } from "./trees.js";

/** @import { BoardElement } from "../../../src/elements/types.js" */
/** @import { WaitClass, WaitNode } from "../../../src/boards/waits.js" */

/** @type {readonly WaitClass[]} */
const CLASSES = Object.freeze([
  Object.freeze({ name: "done", tone: "good", words: "done with" }),
  Object.freeze({ name: "work", tone: "accent", words: "at work" }),
  Object.freeze({ name: "later", tone: "neutral", planned: true, words: "not begun" }),
]);
const [DONE, WORK, LATER] = /** @type {[WaitClass, WaitClass, WaitClass]} */ (CLASSES);

/**
 * A node of the repository o/r, by its number, which waits on the numbers given.
 * @param {number} number
 * @param {readonly number[]} [waitsOn]
 * @param {WaitClass} [look]  at work when left out
 * @returns {WaitNode & { readonly name: string }}
 */
const node = (number, waitsOn = [], look = WORK) => ({
  key: `o/r#${number}`,
  identity: `#${number}`,
  label: `#${number}`,
  order: number,
  look,
  waitsOn: waitsOn.map((one) => `o/r#${one}`),
  name: `number ${number}`,
});

/**
 * What waits on a node: each node's number, its distance and the number of the one it waits through.
 * @param {readonly WaitNode[]} nodes
 * @param {number} centre
 */
function reached(nodes, centre) {
  const { dist, via, ...rest } = reach(waitsGraph(nodes), `o/r#${centre}`);
  /** @param {string | undefined} key */
  const number = (key) => key?.replace("o/r#", "");
  const waits = [...dist].map(([key, distance]) => `${number(key)}@${distance} via ${number(via.get(key)) ?? "-"}`);
  return { ...rest, waits };
}

/**
 * What waits on a node of some, drawn below the key k under one element: the Orbit, the list and the Legend.
 * @param {readonly (WaitNode & { readonly name: string })[]} nodes
 * @param {number} centre
 * @returns {BoardElement}
 */
function drawn(nodes, centre) {
  const graph = waitsGraph(nodes);
  const middle = graph.nodes.get(`o/r#${centre}`);
  assert.ok(middle !== undefined);
  const around = reach(graph, middle.key);
  const onTracks = tracksOf(graph, around).flatMap(([, track]) => track);
  const children = [
    waitsOrbit("k", graph, middle, around),
    ...waitsList("k", graph, middle, around, ({ name, look }) => ({ name, state: look.words })),
    waitsLegend("k/legend", CLASSES, onTracks, "at the centre: the one whose waits are drawn"),
  ];
  return { kind: "Group", key: "root", children: children.flatMap((child) => child ?? []) };
}

describe("src/boards/waits.js", () => {
  it("stands each issue as far out as its longest chain of waits", () => {
    assert.deepEqual(reached([node(1), node(2, [1]), node(3, [2])], 1), {
      deepest: 2,
      count: 2,
      loop: false,
      waits: ["1@0 via -", "2@1 via 1", "3@2 via 2"],
    });
    // 5 waits on 1 through 2, and through 3 and 4.
    const diamond = [node(1), node(2, [1]), node(3, [1]), node(4, [3]), node(5, [2, 4]), node(6, [5, 1])];
    assert.deepEqual(reached(diamond, 1), {
      deepest: 4,
      count: 5,
      loop: false,
      waits: ["1@0 via -", "2@1 via 1", "3@1 via 1", "6@4 via 5", "5@3 via 4", "4@2 via 3"],
    });
    assert.deepEqual(reached(diamond, 6), { deepest: 0, count: 0, loop: false, waits: ["6@0 via -"] });
    assert.equal(reached([node(1, [1])], 1).count, 0, "an issue does not wait on itself");
  });

  it("ends a loop of waits with its rounds, the issue itself not counted", () => {
    // 21, 22 and 23 wait on each other round, 21 waits on 42, and 24 waits on 21.
    const nodes = [node(21, [22, 42]), node(22, [23]), node(23, [21]), node(24, [21])];
    const { waits, ...rest } = reached(nodes, 42);
    assert.deepEqual(rest, { deepest: 19, count: 4, loop: true });
    assert.deepEqual(waits.toSorted(), ["21@19 via 22", "22@18 via 23", "23@17 via 21", "24@17 via 21", "42@0 via -"]);
    const round = reached(nodes, 21);
    assert.deepEqual([round.loop, round.deepest, round.count], [false, 2, 3], "a loop through the centre ends at it");
  });

  it(
    "draws what waits round the centre on tracks, each under the one it waits through, with an Arrow from it, and " +
      "as a list",
    () => {
      // Handed in out of their order: 2, 3 and 6 wait on 1; 4 waits through 3, and 5 through 2.
      const nodes = [node(6, [1]), node(5, [2]), node(4, [3], LATER), node(3, [1]), node(2, [1], DONE), node(1)];
      const tree = drawn(nodes, 1);
      const orbit = at("k/orbit", tree);
      assert.ok(orbit.kind === "Orbit");
      assert.deepEqual(
        [orbit.text, orbit.subject, orbit.action],
        ["#1", "o/r#1", { kind: "select", keys: ["o/r#1"] }],
      );
      assert.deepEqual(keys(orbit), ["k/orbit/1", "k/orbit/2"]);
      // On the second track 5 stands before 4, as 2, which it waits through, stands before 3.
      assert.deepEqual(keys(at("k/orbit/1", tree)), ["k/orbit/#2", "k/orbit/#3", "k/orbit/#6"]);
      assert.deepEqual(keys(at("k/orbit/2", tree)), ["k/orbit/#5", "k/orbit/#4"]);
      assert.deepEqual(at("k/orbit/#3", tree), {
        kind: "Chip",
        key: "k/orbit/#3",
        tone: "accent",
        subject: "o/r#3",
        marks: [{ kind: "Arrow", to: "k/orbit/#4" }],
        action: { kind: "select", keys: ["o/r#3"] },
        text: "#3",
      });
      assert.deepEqual(at("k/orbit/#2", tree).marks, [{ kind: "Arrow", to: "k/orbit/#5" }]);
      assert.equal(at("k/orbit/#6", tree).marks, undefined);
      assert.deepEqual(at("k/orbit/#4", tree), {
        kind: "Chip",
        key: "k/orbit/#4",
        state: "planned",
        subject: "o/r#4",
        action: { kind: "select", keys: ["o/r#4"] },
        text: "#4",
      });
      // A tone that is the element's own when none is written is left out, so the dashed one carries its state alone.
      // The list: the nearest first, those of a track in the nodes' order.
      const rows = keys(tree).filter((key) => key.startsWith("k/list/"));
      assert.deepEqual(rows, ["k/list/#2", "k/list/#3", "k/list/#6", "k/list/#4", "k/list/#5"]);
      assert.deepEqual(rows.map((key) => wordsOf(at(key, tree))), [
        "number 2 State done with Waits waits on #1 directly",
        "number 3 State at work Waits waits on #1 directly",
        "number 6 State at work Waits waits on #1 directly",
        "number 4 State not begun Waits 2 waits from #1 · via #3",
        "number 5 State at work Waits 2 waits from #1 · via #2",
      ]);
      const row = at("k/list/#4", tree);
      assert.ok(row.kind === "Row");
      assert.deepEqual(
        [row.tone, row.state, row.subject, row.action],
        [undefined, "planned", "o/r#4", { kind: "select", keys: ["o/r#4"] }],
      );
      assert.equal(at("k/list/#4/state/word", tree).kind, "Text");
      // Each track with its distance.
      const graph = waitsGraph(nodes);
      assert.deepEqual(
        tracksOf(graph, reach(graph, "o/r#1")).map(([distance, track]) => [distance, track.map(({ name }) => name)]),
        [
          [1, ["number 2", "number 3", "number 6"]],
          [2, ["number 5", "number 4"]],
        ],
      );
    },
  );

  it("holds a name no node has and draws none of it", () => {
    const nodes = [node(1), node(2, [1, 9]), node(3, [9, 9])];
    const graph = waitsGraph(nodes);
    assert.deepEqual([...graph.nodes.keys()], ["o/r#1", "o/r#2", "o/r#3"]);
    assert.deepEqual(graph.up.get("o/r#9")?.map(({ label }) => label), ["#2", "#3"], "each that names it, once");
    const tree = drawn(nodes, 1);
    assert.deepEqual(keys(at("k/orbit", tree)), ["k/orbit/1"]);
    assert.deepEqual(at("k/orbit/1", tree), {
      kind: "Group",
      key: "k/orbit/1",
      children: [
        {
          kind: "Chip",
          key: "k/orbit/#2",
          tone: "accent",
          subject: "o/r#2",
          action: { kind: "select", keys: ["o/r#2"] },
          text: "#2",
        },
      ],
    });
    assert.deepEqual(keys(tree).filter((key) => key.startsWith("k/list/")), ["k/list/#2"]);
    // Of two nodes with one key the first stands.
    const twice = waitsGraph([node(1), node(2, [1]), { ...node(2), label: "again" }]);
    assert.equal(twice.nodes.get("o/r#2")?.label, "#2");
    assert.deepEqual(twice.up.get("o/r#1")?.length, 1);
  });

  it("explains the classes drawn and no other", () => {
    // The centre is done with, and stands on no track: what waits on it is at work and not begun.
    const tree = drawn([node(1, [], DONE), node(2, [1]), node(3, [2], LATER)], 1);
    assert.deepEqual(keys(at("k/legend", tree)), [
      "k/legend/centre",
      "k/legend/rings",
      "k/legend/work",
      "k/legend/later",
    ]);
    assert.deepEqual(lines(at("k/legend", tree)), [
      "at the centre: the one whose waits are drawn",
      "round it: what waits on it that many waits away, by its longest chain of waits; nearer first",
      "at work",
      "not begun",
    ]);
    assert.deepEqual(at("k/legend/later/sample", tree), {
      kind: "Box",
      key: "k/legend/later/sample",
      state: "planned",
    });
    assert.equal(at("k/legend/centre/sample", tree).kind, "Box");
    // With nothing on a track, the centre and the tracks are explained alone.
    assert.deepEqual(keys(waitsLegend("l", CLASSES, [], "the centre")), ["l/centre", "l/rings"]);
  });
});
