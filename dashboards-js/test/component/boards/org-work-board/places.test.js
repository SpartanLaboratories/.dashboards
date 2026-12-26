// Holds src/boards/org-work-board/places.js: the repositories' order and names, what opens the board of an issue, and
// the place, the flow and the shared dates each repository with data of its own is drawn with.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dayNumber } from "../../../../src/boards/calendar.js";
import { boardsOf, placeOf, repositoriesOf, shownName } from "../../../../src/boards/org-work-board/places.js";
import { boardData, boardsFrom, modelOf, repositoryData } from "./models.js";

/** @param {object} fields  the entry's of the repository o/a */
const placeFor = (fields) => placeOf(modelOf({ repositories: [repositoryData("a", fields)] }));

/** @param {object} fields */
function boardsFor(fields) {
  return boardsFrom(fields).boards;
}

/** @param {string} board */
const opened = (board) => ({ kind: "openBoard", board });

describe("src/boards/org-work-board/places.js", () => {
  it("orders the repositories", () => {
    const repositories = repositoriesOf(
      modelOf({
        repositories: [repositoryData("b"), repositoryData("a")],
        organizations: [
          { owner: "p", repositories: [repositoryData("c", {}, "p")] },
          { owner: "q", repositories: [repositoryData("d", {}, "q")] },
        ],
      }),
    );
    assert.deepEqual(repositories.map(({ name }) => name), ["b", "a", "c", "d"]);
    assert.ok(Object.isFrozen(repositories));
  });

  it("shows the owner of another organization's repository", () => {
    const model = modelOf({
      repositories: [repositoryData("a")],
      organizations: [{ owner: "p", repositories: [repositoryData("c", {}, "p")] }],
    });
    assert.deepEqual(repositoriesOf(model).map((repository) => shownName(repository, "o")), ["a", "p/c"]);
  });

  it("opens a board by its key, whether listed or not", () => {
    const { boardOf, prefix, repo } = placeFor({
      boards: { 7: { path: "docs/plans/7-a/dashboard.html", ref: "main" } },
      unlinked: [{ issue: 8, path: "docs/plans/8-b/dashboard.html" }],
    });
    assert.deepEqual(boardOf(7, "o/a"), opened("o/a/docs/plans/7-a/plan.json"));
    assert.deepEqual(boardOf(8, "o/a"), opened("o/a/docs/plans/8-b/plan.json"));
    assert.deepEqual([prefix, repo, boardOf(7), boardOf(7, "o/b")], ["", "", undefined, undefined]);
  });

  it("opens the page of a listed board whose folder makes no key", () => {
    const { boardOf } = placeFor({ boards: { 5: { path: "docs/plans/5-A/dashboard.html", ref: "feat/5-a" } } });
    assert.deepEqual(boardOf(5, "o/a"), {
      kind: "openLink",
      href: "https://github.com/o/a/blob/feat/5-a/docs/plans/5-A/dashboard.html",
    });
  });

  it("opens nothing for an unlinked board with no key, nor for an issue neither names", () => {
    const { boardOf } = placeFor({
      defaultBranch: "main",
      unlinked: [{ issue: 3, path: "docs/plans/3-C/dashboard.html" }, { issue: 2 }],
    });
    assert.deepEqual([boardOf(3, "o/a"), boardOf(2, "o/a"), boardOf(4, "o/a")], [undefined, undefined, undefined]);
  });

  it("lets a board GitHub holds win over one it does not", () => {
    const unlinked = [{ issue: 7, path: "docs/plans/7-b/dashboard.html" }];
    const both = placeFor({ unlinked, boards: { 7: { path: "docs/plans/7-a/dashboard.html", ref: "main" } } });
    assert.deepEqual(both.boardOf(7, "o/a"), opened("o/a/docs/plans/7-a/plan.json"));
    const closed = placeFor({ unlinked, boards: { 7: { path: "docs/plans/7-A/dashboard.html" } } });
    assert.deepEqual(closed.boardOf(7, "o/a"), opened("o/a/docs/plans/7-b/plan.json"));
  });

  it("gives each repository its own place", () => {
    const boards = { 7: { path: "docs/plans/7-a/dashboard.html", ref: "main" } };
    const model = modelOf({
      repositories: [repositoryData("a", { board: boardData("o/a"), boards }), repositoryData("b")],
    });
    const everywhere = placeOf(model);
    const made = boardsOf(model, everywhere);
    assert.deepEqual([...made.keys()], ["o/a"]);
    const place = made.get("o/a")?.place;
    assert.deepEqual([place?.prefix, place?.repo], ["repository/o/a/runs/", "o/a"]);
    assert.ok(everywhere.boardOf(7, "o/a") !== undefined);
    assert.deepEqual(place?.boardOf(7), everywhere.boardOf(7, "o/a"));
    assert.equal(place?.boardOf(7, "o/b"), undefined);
  });

  it("shares the dates of the figures", () => {
    /** @param {string} created @param {string} date */
    const landed = (created, date) => ({ rows: [{ issue: 1, status: "landed", created, landed: { date } }] });
    const boards = boardsFor({
      generated: "2027-01-10",
      repositories: [
        repositoryData("a", { board: boardData("o/a", landed("2027-01-04", "2027-01-05")) }),
        repositoryData("b", { board: boardData("o/b", landed("2027-01-02", "2027-01-03")) }),
      ],
    });
    const span = { first: dayNumber(2027, 1, 2), last: dayNumber(2027, 1, 10) };
    assert.deepEqual([...boards.values()].map(({ setting }) => setting.span), [span, span]);
    const [first] = boards.values();
    assert.ok(first !== undefined);
    const { setting, flow } = first;
    assert.deepEqual([setting.key, setting.about, setting.dayKey(span.first)], [
      "repository/o/a/flow",
      "about/o/a",
      "day:o/a:2027-01-02",
    ]);
    assert.equal(
      setting.lede(flow),
      "Issues on this repository's work board, filed and landed: opened 1, landed 1, open 0; " +
        "every Panel shares the dates.",
    );
    assert.equal(setting.kicker, "a · issues on its work board · one day");
  });

  it("shares none where no figure has a day", () => {
    const repositories = [repositoryData("a", { board: boardData("o/a", { rows: [{ issue: 1 }] }) })];
    const boards = boardsFor({ generated: "2027-01-10", repositories });
    assert.deepEqual([...boards.values()].map(({ setting }) => "span" in setting), [false]);
  });

  it("takes the board's day from the organization's document alone", () => {
    const board = { generated: "2027-02-01", asOf: "2027-02-01", rows: [{ issue: 1, created: "2027-01-04" }] };
    /** @param {object} fields */
    const last = (fields) => {
      const boards = boardsFor({ ...fields, repositories: [repositoryData("a", { board: boardData("o/a", board) })] });
      return boards.get("o/a")?.setting.span?.last;
    };
    assert.equal(last({ generated: "2027-01-10" }), dayNumber(2027, 1, 10));
    assert.equal(last({}), dayNumber(2027, 1, 4));
  });
});
