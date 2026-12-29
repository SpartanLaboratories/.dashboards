// Holds that the issue board's kind gives the same tree for the same data: the expected document of each fixture board,
// byte for byte, from its data once and again, frozen, and with its fields in another order; and that an entry more in
// a list, or a run gone on to its next step, leaves every key as it was but those of what is no longer said; so in
// the other Tabs, their entries and the Context, where a class, a line of the trail and a file each stay at their key.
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

/**
 * A board's data as the test of the other Tabs changes it: any field, since each board is changed in fields of its
 * own.
 * @typedef {Record<string, any>} Loose
 */

/**
 * A board that grows: name, the folder its key ends with; grow, which changes a copy of its data; goes, the keys
 * that stand no more, each with all below it; stays, an element that stands where it stood, by its key and its
 * text.
 * @typedef {{
 *   readonly name: string;
 *   readonly grow: (data: Loose) => void;
 *   readonly goes: readonly string[];
 *   readonly stays: readonly [string, string];
 * }} Grown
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

/**
 * A Row's unit, by its number.
 * @param {Loose} data
 * @param {number} n
 * @returns {Loose}
 */
function rowOfUnit(data, n) {
  return data["rows"].find((/** @type {Loose} */ row) => row["unit"]?.n === n);
}

/** @type {readonly Grown[]} */
const GROWN = [
  {
    // One more entry at the end of each section of the consequences, one more class, module, follow-up, note and
    // document; a result for PageListTest; and S5 done, by which order-key leaves in-progress.
    name: "61-list-order",
    grow: (data) => {
      const { impact, tests, wip } = data;
      impact.downstream.push({ who: "Another reader", kind: "consumer", effect: "additive", summary: "One more." });
      impact.adaptation.push({ who: "Another reader", need: "optional", summary: "One more." });
      impact.api.push({ surface: "`Another`", change: "added", summary: "One more." });
      impact.conversion.push({ what: "One more step." });
      // A class of the first set drawn, so that it stands before the classes of the other sets.
      tests.added.push({ class: "lists.order.AnotherTest", module: "lists", testSet: "gating", tests: 1 });
      tests.other.byModule = { ...tests.other.byModule, zeta: { gating: 1 } };
      data["followUps"] = [{ name: "one-more", note: "One more." }];
      data["notes"] = { "one more": "One more." };
      data["documents"].push({ label: "One more", path: "more.md" });
      const first = tests.relevant.find((/** @type {Loose} */ entry) => entry.class.endsWith(".PageListTest"));
      first.result = { state: "passed" };
      const stage = wip.stages.find((/** @type {Loose} */ entry) => entry.id === "S5");
      stage.state = "done";
      stage.finished = "2027-03-12T08:00:00Z";
    },
    goes: [
      "final/shown/all/row/order-key/lead",
      "final/shown/in-progress",
      "final/legend/states/in-progress",
      "how-built/legend/stages/current",
      "how-built/legend/states/in-progress",
      "how-built/legend/marks",
      "tests/relevant/legend/results/not-run",
      "about/row/order-key/built/lead",
      "context/follow-ups/none",
    ],
    stays: ["tests/added/class/lists/lists.sort.AlikeTest/", "AlikeTest"],
  },
  {
    // Unit 17 lands on 12 February 2027, two days after unit 1, so that the window of 14 days still holds both; it
    // has a run and its days.
    name: "70-every-step",
    grow: (data) => {
      const row = rowOfUnit(data, 17);
      row["asBuilt"].state = "landed";
      row["unit"].landing = { pr: 199, merge: "abc1234", into: "feat/issue-70-every-step" };
      row["unit"].run = {
        merged: "2027-02-12T10:00:00Z",
        rows: 2,
        visits: [
          {
            step: "implementation",
            label: "Implementation",
            family: "build",
            shade: 100,
            from: "2027-02-11T08:00:00Z",
            to: "2027-02-11T10:00:00Z",
          },
        ],
      };
      row["unit"].dates = { created: "2027-02-04", landed: "2027-02-12" };
    },
    goes: [
      "final/shown/complete",
      "final/changes/own/none-so-far",
      "final/legend/states/complete",
      "landing-order/legend/states/complete",
      "about/row/complete/built/unit/branch",
      "context/legend/states/complete",
    ],
    stays: ["tests/added/class/complete/books/books.chain.CompleteTest/", "CompleteTest"],
  },
  {
    // Unit 5 lands; a third run in unit 3's runs; and one more line of the trail, last in the data and, by its
    // moment, before the two lines that stand last.
    name: "2-page-reader",
    grow: (data) => {
      const row = rowOfUnit(data, 5);
      row["asBuilt"] = { state: "landed", summary: "The letters stand." };
      row["unit"].landing = { pr: 99, merge: "f5a6b7c", into: "feat/issue-2-page-reader" };
      rowOfUnit(data, 3)["unit"].runs.push({ issue: 25, run: { merged: "2027-03-15T10:00:00Z", rows: 1, visits: [] } });
      data["trail"].push({ date: "2027-03-11T09:00:00Z", label: "One more line" });
    },
    goes: [
      "final/shown/all/row/letters-page/next",
      "final/shown/pending",
      "final/legend/states/pending",
      "final/legend/marks",
      "consequences/merges/missing/to-land",
      "landing-order/unit/letters-page/next",
      "landing-order/legend/states/pending",
      "landing-order/legend/marks",
      "about/row/reader-core/waits/legend/next",
      "about/row/reader-pages/waits/legend/next",
      "context/roadmap/unit/letters-page/line/next",
      "context/legend/states/pending",
      "context/legend/marks",
    ],
    stays: ["context/trail/line/4/label/1", "Filed late: the letters' page, which no unit reads"],
  },
  {
    // One more file in the record of the lines by folder, the largest of all, so that it is drawn first.
    name: "11-record-form",
    grow: (data) => {
      const file = { path: "vault/src/main/record/Mark.txt", add: 300, del: 0, bin: false, kind: "code" };
      data["asBuilt"].footprint.largest.push({ ...file, system: "vault-index" });
    },
    goes: [],
    stays: [
      "how-built/lines/without/file/vault%002Fsrc%002Ftest%002Frecord%002FFormTest.txt",
      "vault/src/test/record/FormTest.txt",
    ],
  },
];

/**
 * The other Tabs of a board, the inspector's entries and the Context, of the tree the kind makes of its data.
 * @param {object} data
 * @returns {readonly unknown[]}
 */
function otherTabsOf(data) {
  const { footer, inspector, tabs } = JSON.parse(textOf([data]));
  const after = tabs.findIndex((/** @type {{ key: string }} */ tab) => tab.key === "tab/timeline") + 1;
  assert.ok(after > 0);
  return [tabs.slice(after), inspector, footer[0]];
}

/**
 * The element of a key in a JSON value.
 * @param {unknown} value
 * @param {string} key
 * @returns {Loose | undefined}
 */
function elementAt(value, key) {
  if (typeof value !== "object" || value === null) {
    return undefined;
  }
  if ("key" in value && value.key === key) {
    return value;
  }
  return Object.values(value)
    .map((held) => elementAt(held, key))
    .find((found) => found !== undefined);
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

  // The case's name, in two parts for the length of the line.
  const growing = "keeps every key of the other Tabs when their lists grow, a class first runs,";
  it(`${growing} a stage ends and a unit lands`, () => {
    for (const { name, grow, goes, stays } of GROWN) {
      const data = dataOf(name);
      const grown = structuredClone(data);
      grow(grown);
      const [first, second] = [otherTabsOf(data), otherTabsOf(grown)];
      const after = new Set(keysOf(second));
      const lost = keysOf(first).filter((key) => !after.has(key));
      // A key goes with all below it: those that go below none that goes.
      assert.deepEqual(
        lost.filter((key) => !lost.some((other) => key.startsWith(`${other}/`))).toSorted(),
        goes.toSorted(),
        name,
      );
      const [key, text] = stays;
      assert.equal(elementAt(first, key)?.["text"], text, name);
      assert.equal(elementAt(second, key)?.["text"], text, name);
    }
  });
});
