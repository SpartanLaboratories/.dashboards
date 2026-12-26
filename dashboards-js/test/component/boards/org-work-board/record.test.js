// Holds src/boards/org-work-board/record.js: where the Tab Run record stands, and what it holds.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { recordTab } from "../../../../src/boards/org-work-board/record.js";
import { weeksModel } from "../../../../src/boards/org-work-board/weeks.js";
import { at, elementsOf, keys, wordsOf } from "../runs/models.js";
import { boardData, boardsFrom, repositoryData } from "./models.js";

/** @param {object} fields */
function tabFor(fields) {
  const { model, place, boards } = boardsFrom(fields);
  return recordTab(model, boards, weeksModel(model), place);
}

/** @param {readonly object[]} rows  those of the repository o/a */
const ofA = (rows) => tabFor({ repositories: [repositoryData("a", { board: boardData("o/a", { rows }) })] });

const VISITED = {
  issue: 1,
  status: "active",
  run: { visits: [{ step: "plan", from: "2026-10-27T10:00:00Z", to: "2026-10-27T11:00:00Z" }] },
};
const LANDED = { issue: 2, status: "landed", landed: { date: "2026-10-27" } };

describe("src/boards/org-work-board/record.js", () => {
  it("stands for a visit or a landing", () => {
    for (const row of [VISITED, LANDED]) {
      const tab = ofA([row]);
      assert.deepEqual([tab?.kind, tab?.key, tab?.text], ["Tab", "tab/record", "Run record"]);
    }
    for (const rows of [[{ ...VISITED, chain: { units: [{ n: 1 }] } }], [{ ...LANDED, closed: true }], []]) {
      assert.equal(ofA(rows), undefined);
    }
  });

  it("holds the clock, then the weeks", () => {
    const visited = ofA([VISITED]);
    assert.deepEqual(keys(visited), ["clock", "weeks"]);
    assert.equal(wordsOf(at("weeks", visited)), "No run has landed in any repository on this board yet.");
    const undated = ofA([{ issue: 2, status: "landed" }]);
    assert.deepEqual(keys(undated), ["clock", "weeks"]);
    assert.equal(
      wordsOf(at("clock/none", undated)),
      "No repository's run has a step time or a landing date recorded: there is nothing to put on the clock yet.",
    );
    assert.ok(keys(at("weeks", undated)).includes("weeks/repository/o/a"));
  });

  it("heads each repository's runs", () => {
    const tab = tabFor({
      repositories: [repositoryData("a", { board: boardData("o/a", { rows: [VISITED] }) })],
      organizations: [
        { owner: "p", repositories: [repositoryData("c", { board: boardData("p/c", { rows: [VISITED] }) }, "p")] },
      ],
    });
    assert.equal(
      wordsOf(at("clock/lede", tab)),
      "Every run of every repository on one clock, grouped by repository; where no run was active the clock is cut " +
        "for every bar alike.",
    );
    assert.ok(tab !== undefined);
    const first = elementsOf(at("clock/windows", tab)).find(({ kind }) => kind === "Tab");
    assert.ok(first !== undefined && "text" in first);
    assert.equal(first.text, "Most at once (2, 27 Oct)");
    const headings = elementsOf(first).filter((one) => "role" in one && one.role === "heading");
    assert.deepEqual(
      headings.map(({ key }) => key),
      [`${first.key}/repository/o/a`, `${first.key}/repository/p/c`],
    );
    assert.deepEqual(headings.map(wordsOf), ["a", "p/c"]);
  });
});
