// Holds src/boards/runs/waits.js: how far out each issue that waits stands, which issues are open and in which
// order they are ranked, and what the Tab Blocking draws of them.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { blockingTab, rankedWaits, reach, waitsGraph } from "../../../../src/boards/runs/waits.js";
import { at, keys, lines, wordsOf } from "../trees.js";
import { boardOf, modelOf } from "./models.js";

// The repository work board's words.
const WORDS = {
  lede: "The open issues something waits on, ranked by how many wait on each, directly or through others.",
  none: "Nothing open on this board has anything waiting on it.",
};

/** @param {readonly object[]} rows */
function tabOf(rows) {
  const { model, place } = boardOf({ rows });
  return blockingTab([model], waitsGraph([model], place), place, WORDS);
}

/**
 * The waits of a board's Rows.
 * @param {readonly object[]} rows
 */
function graphOf(rows) {
  const { model, place } = boardOf({ rows });
  return waitsGraph([model], place);
}

/** The place of a display of several repositories. */
const EVERYWHERE = { prefix: "", repo: "", boardOf: () => undefined };

/**
 * The waits of two repositories, o/a and o/b, and their Tab.
 * @param {readonly object[]} first  the Rows of o/a
 * @param {readonly object[]} second  the Rows of o/b
 */
function ofTwo(first, second) {
  const models = [modelOf({ repo: "o/a", rows: first }), modelOf({ repo: "o/b", rows: second })];
  const graph = waitsGraph(models, EVERYWHERE);
  return { graph, tab: blockingTab(models, graph, EVERYWHERE, WORDS) };
}

/**
 * A Row that waits on issues of the board, or on the entries given.
 * @param {number} issue
 * @param {readonly (number | object)[]} [waitsOn]
 * @param {object} [fields]
 */
const row = (issue, waitsOn = [], fields) => ({
  issue,
  status: "building",
  waitsOn: waitsOn.map((one) => (typeof one === "number" ? { issue: one, state: "OPEN" } : one)),
  ...fields,
});

/**
 * What waits on an issue: each issue's number, its distance and the number of the one it waits through.
 * @param {readonly object[]} rows
 * @param {number} centre
 */
function reached(rows, centre) {
  const { dist, via, ...rest } = reach(graphOf(rows), `o/r#${centre}`);
  /** @param {string | undefined} key */
  const number = (key) => key?.replace("o/r#", "");
  const waits = [...dist].map(([key, distance]) => `${number(key)}@${distance} via ${number(via.get(key)) ?? "-"}`);
  return { ...rest, waits };
}

describe("src/boards/runs/waits.js", () => {
  it("stands each issue as far out as its longest chain of waits", () => {
    assert.deepEqual(reached([row(1), row(2, [1]), row(3, [2])], 1), {
      deepest: 2,
      count: 2,
      loop: false,
      waits: ["1@0 via -", "2@1 via 1", "3@2 via 2"],
    });
    // 5 waits on 1 through 2, and through 3 and 4.
    const diamond = [row(1), row(2, [1]), row(3, [1]), row(4, [3]), row(5, [2, 4]), row(6, [5, 1])];
    assert.deepEqual(reached(diamond, 1), {
      deepest: 4,
      count: 5,
      loop: false,
      waits: ["1@0 via -", "2@1 via 1", "3@1 via 1", "6@4 via 5", "5@3 via 4", "4@2 via 3"],
    });
    assert.deepEqual(reached(diamond, 6), { deepest: 0, count: 0, loop: false, waits: ["6@0 via -"] });
    assert.equal(reached([row(1, [1])], 1).count, 0, "an issue does not wait on itself");
  });

  it("ends a loop of waits with its rounds, the issue itself not counted", () => {
    // 21, 22 and 23 wait on each other round, 21 waits on 42, and 24 waits on 21.
    const rows = [row(21, [22, 42]), row(22, [23]), row(23, [21]), row(24, [21])];
    const { waits, ...rest } = reached(rows, 42);
    assert.deepEqual(rest, { deepest: 19, count: 4, loop: true });
    assert.deepEqual(waits.toSorted(), ["21@19 via 22", "22@18 via 23", "23@17 via 21", "24@17 via 21", "42@0 via -"]);
    const round = reached(rows, 21);
    assert.deepEqual([round.loop, round.deepest, round.count], [false, 2, 3], "a loop through the centre ends at it");
  });

  it("ranks the open issues by how many wait, then by the longest chain, then by their order", () => {
    const rows = [
      row(1),
      row(2),
      row(3),
      row(10, [1, 2, { issue: 7, repo: "o/lib", state: "OPEN" }, { issue: 9, state: "OPEN" }]),
      row(11, [10, 3]),
      row(12, [3]),
    ];
    const ranked = rankedWaits(graphOf(rows));
    assert.deepEqual(
      ranked.map(({ node, reached: { count, deepest } }) => `${node.label} ${count} ${deepest}`),
      ["#1 2 2", "#2 2 2", "#9 2 2", "lib#7 2 2", "#3 2 1", "#10 1 1"],
    );
  });

  it("orders two issues of one number by their repositories, whichever is named first", () => {
    const app = { issue: 7, repo: "o/app", state: "OPEN" };
    const lib = { issue: 7, repo: "o/lib", state: "OPEN" };
    for (const waitsOn of [[lib, app], [app, lib]]) {
      const ranked = rankedWaits(graphOf([row(1, waitsOn)]));
      assert.deepEqual(ranked.map(({ node }) => node.key), ["o/app#7", "o/lib#7"]);
    }
  });

  it("takes an issue as open by its Row, else by the first entry that names it", () => {
    /** @param {object} fields */
    const isRanked = (fields) =>
      rankedWaits(graphOf([row(1, [], fields), row(2, [1])])).length === 1;
    for (const status of ["building", "complete", "next", "not-started", "no-board", "closed"]) {
      assert.ok(isRanked({ status }), status);
    }
    for (const status of ["landed", "merged", "abandoned", "not-planned", "duplicate"]) {
      assert.ok(!isRanked({ status }), status);
    }
    assert.ok(!isRanked({ state: "CLOSED" }));
    /** @param {...object} entries */
    const isEntryRanked = (...entries) =>
      rankedWaits(
        graphOf(entries.map((entry, index) => row(index + 2, [{ issue: 1, ...entry }]))),
      ).length === 1;
    assert.ok(isEntryRanked({ state: "OPEN", build: "blocking" }));
    assert.ok(isEntryRanked({ state: "OPEN" }, { state: "CLOSED" }));
    assert.ok(!isEntryRanked({ state: "CLOSED" }, { state: "OPEN" }));
    assert.ok(!isEntryRanked({}));
    for (const build of ["clear", "dropped", "pre-built"]) {
      assert.ok(!isEntryRanked({ state: "OPEN", build }), build);
    }
  });

  it("stands only where an issue waits, a roadmap's waits not counted", () => {
    assert.equal(tabOf([row(1)]), undefined);
    assert.equal(tabOf([row(1), row(2, [1], { spans: "x" })]), undefined);
    assert.equal(tabOf([row(1), row(2, [1])])?.key, "tab/blocking");
  });

  it("says so where nothing open has anything waiting on it", () => {
    const tab = tabOf([row(1, [], { status: "landed" }), row(2, [1])]);
    assert.deepEqual(keys(tab), ["waits/none", "waits/none/why"]);
    assert.deepEqual(lines(tab), [
      "Nothing open on this board has anything waiting on it.",
      "Every issue something here waits on has landed, merged or closed.",
    ]);
  });

  it("lists the ranked issues, each showing its Tab", () => {
    const tab = tabOf([
      row(1, [], { title: "One" }),
      row(2, [1]),
      row(3, [2, { issue: 7, repo: "o/lib", state: "OPEN" }], { spans: undefined }),
      row(4, [], { spans: "x" }),
    ]);
    assert.deepEqual(keys(tab), ["waits/lede", "waits/board", "waits/legend", "waits/roadmaps"]);
    assert.deepEqual(keys(at("waits/board", tab)), ["waits/rank", "waits/on"]);
    assert.deepEqual(at("waits/board", tab).kind === "Group" && at("waits/on", tab).kind, "Group");
    assert.deepEqual(lines(at("waits/rank", tab)), [
      "#1 One State building Waiting on it 2 issues waiting · the longest chain 2 waits",
      "#2 State building Waiting on it 1 issue waiting · the longest chain 1 wait",
      "o/lib#7 State no board here · open Waiting on it 1 issue waiting · the longest chain 1 wait",
    ]);
    const first = at("waits/rank/#1", tab);
    assert.deepEqual([first.subject, first.action], ["o/r#1", { kind: "showTab", target: "waits/on/#1" }]);
    assert.deepEqual(keys(at("waits/on", tab)), ["waits/on/#1", "waits/on/#2", "waits/on/o/lib#7"]);
    assert.equal(
      wordsOf(at("waits/roadmaps", tab)),
      "a roadmap waits on all its units, and is not counted as waiting on them",
    );
    assert.equal(keys(tabOf([row(1), row(2, [1])])).includes("waits/roadmaps"), false);
  });

  it("draws the issues round one on tracks, each under the one it waits through, with an Arrow from it", () => {
    const tab = tabOf([row(1, [], { title: "One" }), row(2, [1]), row(3, [1]), row(4, [3]), row(5, [2]), row(6, [1])]);
    const centre = at("waits/on/#1", tab);
    assert.deepEqual(keys(centre), [
      "waits/on/#1/line",
      "waits/on/#1/orbit",
      "waits/on/#1/list/#2",
      "waits/on/#1/list/#3",
      "waits/on/#1/list/#6",
      "waits/on/#1/list/#4",
      "waits/on/#1/list/#5",
    ]);
    assert.equal(lines(centre)[0], "What waits on #1 One 5 issues · the longest chain 2 waits");
    const orbit = at("waits/on/#1/orbit", tab);
    assert.ok(orbit.kind === "Orbit");
    assert.deepEqual([orbit.text, orbit.subject, orbit.action], ["#1", "o/r#1", { kind: "select", keys: ["o/r#1"] }]);
    // 18 is the length of waits/on/#1/orbit/, which each track's key begins with.
    assert.deepEqual(orbit.children?.map((track) => `${track.key.slice(18)}: ${lines(track).join(" ")}`), [
      "1: #2 #3 #6",
      "2: #5 #4",
    ]);
    assert.deepEqual(at("waits/on/#1/orbit/#3", tab), {
      kind: "Chip",
      key: "waits/on/#1/orbit/#3",
      tone: "accent",
      subject: "o/r#3",
      marks: [{ kind: "Arrow", to: "waits/on/#1/orbit/#4" }],
      action: { kind: "select", keys: ["o/r#3"] },
      text: "#3",
    });
    assert.equal(at("waits/on/#1/orbit/#6", tab).marks, undefined);
    assert.deepEqual(lines(centre).slice(2, 7), [
      "#2 State building Waits waits on #1 directly",
      "#3 State building Waits waits on #1 directly",
      "#6 State building Waits waits on #1 directly",
      "#4 State building Waits 2 waits from #1 · via #3",
      "#5 State building Waits 2 waits from #1 · via #2",
    ]);
  });

  it("says where the waits form a loop", () => {
    const tab = tabOf([row(1, [2, 9]), row(2, [1])]);
    const words =
      "the waits recorded form a loop: an issue in it stands as far out as the loop allowed, not by a longest chain";
    assert.equal(wordsOf(at("waits/on/#9/loop", tab)), words);
    assert.equal(keys(at("waits/on/#1", tab)).includes("waits/on/#1/loop"), false);
  });

  it("draws each state in its class, and explains the classes drawn alone", () => {
    const states = {
      landed: "good live landed, or merged and awaiting close",
      merged: "good live landed, or merged and awaiting close",
      complete: "good live complete · not merged",
      building: "accent live at work: planning, building, in progress, or waiting on you",
      planning: "accent live at work: planning, building, in progress, or waiting on you",
      "in-progress": "accent live at work: planning, building, in progress, or waiting on you",
      halted: "accent live at work: planning, building, in progress, or waiting on you",
      escalated: "accent live at work: planning, building, in progress, or waiting on you",
      next: "accent planned up next · not started",
      "not-started": "neutral planned not started",
      abandoned: "neutral live closed without landing: cancelled, not planned or a duplicate",
      "not-planned": "neutral live closed without landing: cancelled, not planned or a duplicate",
      duplicate: "neutral live closed without landing: cancelled, not planned or a duplicate",
      "no-board": "neutral live no board: by its number only",
    };
    for (const [status, shown] of Object.entries(states)) {
      const tab = tabOf([row(1), row(2, [1], { status })]);
      const { tone = "neutral", state = "live" } = at("waits/on/#1/orbit/#2", tab);
      const legend = lines(at("waits/legend", tab));
      assert.equal(`${tone} ${state} ${legend.at(-1)}`, shown, status);
      assert.deepEqual(legend.slice(0, -1), [
        "at the centre: the issue whose waits are drawn",
        "round it: what waits on it that many waits away, by its longest chain of waits; nearer first",
      ]);
    }
  });

  it("orders issues by their repository, then their number", () => {
    const { graph } = ofTwo(
      [row(2), row(3, [2])],
      [row(1), row(4, [1, { issue: 1, repo: "o/x", state: "OPEN" }])],
    );
    assert.deepEqual(rankedWaits(graph).map(({ node }) => node.key), ["o/a#2", "o/b#1", "o/x#1"]);
  });

  it("follows a wait from one repository into another", () => {
    const { tab } = ofTwo([row(2, [], { title: "Two" })], [row(1, [{ issue: 2, repo: "o/a", state: "OPEN" }])]);
    assert.deepEqual(keys(at("waits/rank", tab)), ["waits/rank/o/a#2"]);
    assert.equal(
      wordsOf(at("waits/rank/o/a#2", tab)),
      "a#2 Two State building Waiting on it 1 issue waiting · the longest chain 1 wait",
    );
    const chip = at("waits/on/o/a#2/orbit/o/b#1", tab);
    assert.deepEqual([chip.kind, wordsOf(chip), chip.subject], ["Chip", "b#1", "o/b#1"]);
  });

  it("names an issue no board has in full", () => {
    const { tab } = ofTwo([row(1, [{ issue: 3, repo: "o/x", state: "OPEN" }])], []);
    const ranked = at("waits/rank/o/x#3", tab);
    const centre = at("waits/on/o/x#3", tab);
    assert.deepEqual(["text" in ranked && ranked.text, "text" in centre && centre.text], ["o/x#3", "x#3"]);
  });
});
