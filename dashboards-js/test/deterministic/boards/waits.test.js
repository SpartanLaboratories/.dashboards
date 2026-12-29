// Holds that src/boards/waits.js is pure: each of its functions gives what it should for the same arguments, frozen at
// every depth, with a call for others between.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { reach, tracksOf, waitsGraph, waitsLegend, waitsList, waitsOrbit } from "../../../src/boards/waits.js";
import { assertSteady, frozen, keysOf } from "./support.js";

/** @import { WaitNode } from "../../../src/boards/waits.js" */

const WORK = Object.freeze({ name: "work", tone: "accent", words: "at work" });
const NODES = /** @type {readonly [WaitNode, WaitNode]} */ (
  frozen([
    { key: "o/r#2", identity: "#2", label: "#2", order: 2, look: WORK, waitsOn: ["o/r#1"] },
    { key: "o/r#1", identity: "#1", label: "#1", order: 1, look: WORK, waitsOn: [] },
  ])
);
const [SECOND, FIRST] = NODES;
const ALONE = Object.freeze([FIRST]);
/** @param {WaitNode} node */
const wordsOf = ({ label }) => ({ name: `the node ${label}`, state: "at work" });

describe("src/boards/waits.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    const graph = waitsGraph(NODES);
    const alone = waitsGraph(ALONE);
    const reached = reach(graph, "o/r#1");
    const none = reach(alone, "o/r#1");
    /** @param {ReturnType<typeof waitsGraph>} made */
    const read = ({ nodes, up }) => ({
      nodes: [...nodes.keys()],
      up: [...up].map(([key, waiting]) => [key, waiting.map((node) => node.key)]),
    });
    /** @param {ReturnType<typeof reach>} around */
    const told = ({ dist, via, ...rest }) => ({ dist: [...dist], via: [...via], ...rest });
    assertSteady({
      waitsGraph: {
        call: () => read(waitsGraph(NODES)),
        expected: { nodes: ["o/r#2", "o/r#1"], up: [["o/r#1", ["o/r#2"]]] },
        other: () => read(waitsGraph(ALONE)),
      },
      reach: {
        call: () => told(reach(graph, "o/r#1")),
        expected: {
          dist: [
            ["o/r#1", 0],
            ["o/r#2", 1],
          ],
          via: [["o/r#2", "o/r#1"]],
          deepest: 1,
          count: 1,
          loop: false,
        },
        other: () => told(reach(graph, "o/r#2")),
      },
      tracksOf: { call: () => tracksOf(graph, reached), expected: [[1, [SECOND]]], other: () => tracksOf(alone, none) },
      waitsOrbit: {
        call: () => waitsOrbit("k", graph, FIRST, reached),
        expected: {
          kind: "Orbit",
          key: "k/orbit",
          subject: "o/r#1",
          action: { kind: "select", keys: ["o/r#1"] },
          text: "#1",
          children: [
            {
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
            },
          ],
        },
        other: () => waitsOrbit("k", alone, FIRST, none),
      },
      waitsList: {
        call: () => waitsList("k", graph, FIRST, reached, wordsOf),
        expected: [
          {
            kind: "Row",
            key: "k/list/#2",
            tone: "accent",
            subject: "o/r#2",
            action: { kind: "select", keys: ["o/r#2"] },
            text: "the node #2",
            children: [
              {
                kind: "Cell",
                key: "k/list/#2/state",
                text: "State",
                children: [{ kind: "Text", key: "k/list/#2/state/word", text: "at work" }],
              },
              {
                kind: "Cell",
                key: "k/list/#2/waits",
                text: "Waits",
                children: [{ kind: "Text", key: "k/list/#2/waits/words", text: "waits on #1 directly" }],
              },
            ],
          },
        ],
        other: () => waitsList("k", alone, FIRST, none, wordsOf),
      },
      waitsLegend: {
        call: () => keysOf(waitsLegend("l", [WORK], [SECOND], "the centre")),
        expected: [
          "l",
          "l/centre",
          "l/centre/sample",
          "l/centre/words",
          "l/rings",
          "l/rings/words",
          "l/work",
          "l/work/sample",
          "l/work/words",
        ],
        other: () => keysOf(waitsLegend("l", [WORK], [], "the centre")),
      },
    });
    assert.equal(graph.compare(FIRST, SECOND) < 0, true);
  });
});
