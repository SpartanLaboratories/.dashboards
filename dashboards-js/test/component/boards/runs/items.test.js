// Holds src/boards/runs/items.js: what a work board's Rows hand to the modules every board shares: which Rows stand on
// the clock, which are closed, whose landing is given, and how a Row's reviews read.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ISSUE_FLOW, clockItems, flowItems, lookIn, overAt } from "../../../../src/boards/runs/items.js";
import { modelOf, rowOf } from "./models.js";

describe("src/boards/runs/items.js", () => {
  it("gives the clock the Rows that ran or landed, and no chain", () => {
    const visits = [{ step: "plan", from: "2027-01-02T10:00:00Z", to: "2027-01-02T11:00:00Z" }];
    const rows = [
      { issue: 1, title: "One", status: "building", run: { visits } },
      { issue: 2, status: "landed", landed: { date: "2027-01-03" } },
      { issue: 3, status: "landed", landed: { date: "2027-01-03" }, run: { visits }, chain: {} },
      { issue: 4, status: "building" },
      { issue: 5, status: "building", landed: { date: "2027-01-03" } },
      { issue: 6, status: "halted", run: {} },
    ];
    const model = modelOf({ rows });
    const [ran, landed, empty] = model.rows.filter(({ issue }) => [1, 2, 6].includes(issue));
    assert.deepEqual(clockItems(model), [
      { number: 1, title: "One", label: "#1", run: ran?.run, landed: undefined, isOpen: true },
      { number: 2, title: undefined, label: "#2", run: undefined, landed: landed?.landed?.date, isOpen: false },
      { number: 6, title: undefined, label: "#6", run: empty?.run, landed: undefined, isOpen: true },
    ]);
    assert.equal(ran?.run?.visits.length, 1);
    assert.equal(landed?.landed?.date?.day, 20_821);
    // On a board of several repositories each item carries its own.
    const named = clockItems(model, "o/r").map(({ number, repo }) => `${repo}#${number}`);
    assert.deepEqual(named, ["o/r#1", "o/r#2", "o/r#6"]);
  });

  it("gives a landing's day of a Row that has landed or is merged alone", () => {
    const landed = { date: "2027-01-03" };
    assert.equal(overAt(rowOf({ status: "landed", landed }))?.day, 20_821);
    assert.equal(overAt(rowOf({ status: "merged", landed }))?.day, 20_821);
    assert.equal(overAt(rowOf({ status: "building", landed })), undefined);
    assert.equal(overAt(rowOf({ landed })), undefined);
    assert.equal(overAt(rowOf({ status: "landed" })), undefined);
    assert.equal(overAt(rowOf({ status: "landed", landed: { pr: 5 } })), undefined);
  });

  it("gives the figure's items, the closed told by the Row and by its status", () => {
    const rows = [
      { issue: 1, title: "One", status: "landed", created: "2027-01-01", landed: { date: "2027-01-03" } },
      { issue: 2, status: "landed", closed: true },
      { issue: 3, status: "abandoned" },
      { issue: 4, status: "not-planned" },
      { issue: 5, status: "duplicate" },
      { issue: 6, status: "building", created: "2027-01-02", landed: { date: "2027-01-03" } },
      { issue: 7 },
    ];
    const items = flowItems(modelOf({ rows }).rows);
    assert.deepEqual(
      items.map(({ number, isLanded, isClosed }) => [number, isLanded, isClosed]),
      [
        [1, true, false],
        [2, true, true],
        [3, false, true],
        [4, false, true],
        [5, false, true],
        [6, false, false],
        [7, false, false],
      ],
    );
    const [one, , , , , six, seven] = items;
    assert.deepEqual([one?.title, one?.filed?.day, one?.landed?.day], ["One", 20_819, 20_821]);
    assert.deepEqual([six?.filed?.day, six?.landed?.day], [20_820, 20_821]);
    assert.deepEqual(seven, {
      number: 7,
      title: undefined,
      filed: undefined,
      landed: undefined,
      isLanded: false,
      isClosed: false,
    });
    // What both work boards' figures say of what they count.
    assert.deepEqual(ISSUE_FLOW.words, {
      one: "issue",
      opened: "the issues on this board",
      closed:
        "closed without landing (cancelled, not planned, a duplicate, or a tracking issue closed with no merge of " +
        "its own)",
    });
    assert.equal(ISSUE_FLOW.until(20_821), "no projection: the lines stop at the board's date, 3 Jan 2027");
  });

  it("reads a review by the work boards' own table", () => {
    const qa = [
      { pass: 1, verdict: "running" },
      { pass: 2, verdict: "approved" },
      { pass: 3, verdict: "changes-requested" },
      { pass: 4, verdict: "odd" },
    ];
    const landed = rowOf({ status: "landed", qa });
    assert.deepEqual(landed.qa.map(lookIn(landed)), [
      { name: "none", word: "no verdict recorded", tone: "neutral", hasVerdict: false },
      { name: "approved", word: "approved", tone: "good", hasVerdict: true },
      { name: "changes-requested", word: "changes requested", tone: "critical", hasVerdict: true },
      { name: "running", word: "in progress", tone: "neutral", hasVerdict: true },
    ]);
    const open = rowOf({ status: "building", qa });
    assert.deepEqual(open.qa.map(lookIn(open))[0], {
      name: "running",
      word: "in progress",
      tone: "neutral",
      hasVerdict: true,
    });
  });
});
