// Holds src/boards/org-work-board/repositories.js: the Panels of the Tab Repositories, what each says of its
// repository, and what it opens.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { repositoriesTab } from "../../../../src/boards/org-work-board/repositories.js";
import { at, elementsOf, keys, lines, wordsOf } from "../runs/models.js";
import { boardData, boardsFrom, repositoryData } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/** @param {object} fields */
function tabFor(fields) {
  const { model, boards } = boardsFrom(fields);
  return repositoriesTab(model, boards);
}

/**
 * The Panel of the repository o/a.
 * @param {object} entry
 */
const panelFor = (entry) => at("repository/o/a", tabFor({ repositories: [entry] }));

/**
 * The Panel of the repository o/a, with work-board data.
 * @param {object} [board]  the fields of its data beside schema and repo, none when left out
 * @param {object} [fields]  the entry's other fields, none when left out
 */
const drawnFor = (board, fields) => panelFor(repositoryData("a", { board: boardData("o/a", board), ...fields }));

/**
 * Whether an element holds one of a key.
 * @param {string} key
 * @param {BoardElement} element
 */
const has = (key, element) => elementsOf(element).some((one) => one.key === key);

const HEAD = "1".repeat(40);

describe("src/boards/org-work-board/repositories.js", () => {
  it("holds its heading, lede, count, Panels and caption in order", () => {
    const tab = tabFor({
      repositories: [repositoryData("b"), repositoryData("a")],
      organizations: [{ owner: "p", repositories: [repositoryData("c", {}, "p")] }],
    });
    assert.deepEqual([tab.key, tab.text], ["tab/repositories", "Repositories"]);
    assert.deepEqual(keys(tab), [
      "repositories/heading",
      "repositories/lede",
      "repositories/count",
      "repository/o/b",
      "repository/o/a",
      "organization/p",
      "repositories/colours",
    ]);
    assert.equal(
      wordsOf(at("repositories/heading", tab)),
      "Every run in every repository, each repository's issues as a tree of its sub-issue chain, then the rest by age",
    );
    assert.equal(
      wordsOf(at("repositories/colours", tab)),
      "Each repository Panel's colours are its own registry's: read a colour inside its Panel, by the Legend at its " +
        "foot",
    );
  });

  it("says what a live board reads", () => {
    const live = tabFor({ live: true, repositories: [repositoryData("a")] });
    assert.equal(
      wordsOf(at("repositories/lede", live)),
      "Each repository's runs are read from its checkout's live data; a run's own detail is on its own board.",
    );
    assert.equal(wordsOf(at("repositories/count", live)), "o · 1 repository");
    assert.equal(
      wordsOf(at("repositories/lede", tabFor({}))),
      "Each repository's work-board data at the time stamped above; a run's live state is on its own board.",
    );
  });

  it("heads a sub-organization", () => {
    const tab = tabFor({
      organizations: [
        { owner: "p", parent: "o", repositories: [repositoryData("c", {}, "p")] },
        { owner: "q", repositories: [repositoryData("d", {}, "q"), repositoryData("e", {}, "q")] },
      ],
    });
    assert.deepEqual(keys(at("organization/p", tab)), ["organization/p/line", "repository/p/c"]);
    assert.equal(wordsOf(at("organization/p/line", tab)), "p sub-organization of o · 1 repository");
    assert.equal(wordsOf(at("organization/q/line", tab)), "q 2 repositories");
    const owner = at("organization/p/line/owner", tab);
    assert.deepEqual(owner.action, { kind: "openLink", href: "https://github.com/p" });
  });

  it("names a repository, its branch and its commit", () => {
    const panel = panelFor(repositoryData("a", { defaultBranch: "main", head: HEAD }));
    assert.equal("text" in panel && panel.text, "a");
    assert.equal(wordsOf(at("repository/o/a/head", panel)), "o/a default branch main @ 1111111");
    assert.deepEqual(at("repository/o/a/head/name", panel).action, {
      kind: "openLink",
      href: "https://github.com/o/a",
    });
    assert.equal(at("repository/o/a/head/branch/name", panel).kind, "CodeLabel");
    const branch = panelFor(repositoryData("a", { defaultBranch: "main" }));
    assert.equal(wordsOf(at("repository/o/a/head/branch", branch)), "default branch main");
    assert.equal(wordsOf(at("repository/o/a/head", panelFor(repositoryData("a", { head: HEAD })))), "o/a");
    // The seventh character is two code units.
    const pair = panelFor(repositoryData("a", { defaultBranch: "main", head: "123456\u{1F600}89" }));
    assert.equal(wordsOf(at("repository/o/a/head/branch", pair)), "default branch main @ 123456\u{1F600}");
  });

  it("says where its data was read from", () => {
    /** @param {object} source */
    const words = (source) => wordsOf(at("repository/o/a/source", drawnFor({}, { source })));
    const read = { file: "docs/plans/board.json", generated: "2027-01-02", asOf: "2027-01-01T08:00:00Z" };
    assert.equal(
      words({ view: "live", ...read }),
      "read from its live view docs/plans/board.json generated 2027-01-02 tracker as of 2027-01-01T08:00:00Z",
    );
    assert.equal(words({ view: "committed" }), "read from its committed repository work board");
    assert.equal(words({ view: "other" }), "read from its work-board data");
    assert.equal(words({}), "read from its work-board data");
    const unsaid = drawnFor();
    assert.ok(!has("repository/o/a/source", unsaid) && !has("repository/o/a/source/none", unsaid));
  });

  it("says that there is no data", () => {
    const panel = panelFor(repositoryData("a", { unlinked: [{ issue: 1 }] }));
    assert.deepEqual(keys(panel), ["repository/o/a/head", "repository/o/a/source/none", "repository/o/a/none"]);
    assert.deepEqual(lines(panel).slice(1), ["no work-board data yet", "no runs recorded"]);
  });

  it("links its boards", () => {
    const links = { repoBoard: "docs/dashboards/index.html" };
    const both = at("repository/o/a/links", drawnFor({}, { links, defaultBranch: "main" }));
    assert.equal(wordsOf(both), "repository work board repository state board");
    assert.deepEqual(at("repository/o/a/links/work-board", both).action, {
      kind: "openBoard",
      board: "o/a/docs/plans/board.json",
    });
    assert.deepEqual(at("repository/o/a/links/state-board", both).action, {
      kind: "openLink",
      href: "https://github.com/o/a/blob/main/docs/dashboards/index.html",
    });
    assert.deepEqual(keys(at("repository/o/a/links", drawnFor({}, { links }))), [
      "repository/o/a/links/work-board",
    ]);
    assert.ok(!has("repository/o/a/links", panelFor(repositoryData("a", { defaultBranch: "main" }))));
    // A key of more than 160 characters is none.
    const [owner, name] = ["p".repeat(39), "n".repeat(100)];
    const long = repositoryData(name, { board: boardData(`${owner}/${name}`), defaultBranch: "main" }, owner);
    const line = `repository/${owner}/${name}/links/work-board`;
    assert.deepEqual(at(line, tabFor({ repositories: [long] })).action, {
      kind: "openLink",
      href: `https://github.com/${owner}/${name}/blob/main/docs/plans/index.html`,
    });
  });

  it("counts its figures", () => {
    /** @param {readonly object[]} rows @param {object} [fields] */
    const figures = (rows, fields) =>
      at("repository/o/a/figures", drawnFor({ rows }, fields));
    assert.deepEqual(lines(figures([{ issue: 1 }])), ["1 run"]);
    const all = figures(
      [
        { issue: 1, status: "landed" },
        { issue: 2, status: "building", active: true },
        { issue: 3, status: "halted" },
        { issue: 4, status: "next" },
      ],
      { unlinked: [{ issue: 2 }] },
    );
    assert.ok("children" in all);
    assert.deepEqual(all.children, [
      { kind: "Chip", key: "repository/o/a/figures/runs", text: "4 runs" },
      { kind: "Chip", key: "repository/o/a/figures/landed", tone: "good", text: "1 landed" },
      { kind: "Chip", key: "repository/o/a/figures/active", text: "1 active now" },
      { kind: "Chip", key: "repository/o/a/figures/waiting", tone: "warning", text: "1 waiting on you" },
      { kind: "Chip", key: "repository/o/a/figures/next", state: "planned", text: "1 up next" },
      { kind: "Chip", key: "repository/o/a/figures/unlinked", text: "1 board not on GitHub yet" },
    ]);
    const closed = [{ issue: 1, status: "landed", closed: true }];
    assert.deepEqual(lines(figures(closed, { unlinked: [{ issue: 2 }, { issue: 3 }] })), [
      "1 run",
      "2 boards not on GitHub yet",
    ]);
  });

  it("draws the figure where there is a Row", () => {
    const panel = drawnFor({ rows: [{ issue: 1, created: "2027-01-02" }] });
    assert.equal(
      wordsOf(at("repository/o/a/flow/lede", panel)),
      "Issues on this repository's work board, filed and landed: opened 1, landed 0, open 1; every Panel shares the " +
        "dates.",
    );
    assert.equal(at("repository/o/a/flow/point/2027-01-02/filed", panel).subject, "day:o/a:2027-01-02");
    assert.ok(!has("repository/o/a/flow", drawnFor()));
  });

  it("says so where no issue has a filing day", () => {
    const panel = drawnFor({ rows: [{ issue: 1 }] });
    assert.equal(
      wordsOf(at("repository/o/a/flow", panel)),
      "No issue on this repository's work board has a recorded filing date: there is nothing to draw yet. " +
        "1 issue with no recorded filing date, not drawn.",
    );
  });

  it("opens its runs under its own name", () => {
    const runs = at("repository/o/a/runs", drawnFor({ rows: [{ issue: 1 }] }));
    assert.ok(runs.kind === "Disclosure");
    assert.deepEqual([runs.text, runs.open, keys(runs)[0]], ["a, 1 run", true, "repository/o/a/runs/tree"]);
    assert.equal(at("repository/o/a/runs/#1", runs).kind, "Row");
    const none = at("repository/o/a/runs", drawnFor());
    assert.deepEqual(["text" in none && none.text, lines(none)], ["a, 0 runs", ["No runs recorded yet."]]);
  });

  it("explains its own systems", () => {
    const panel = drawnFor({
      systems: [
        { slug: "a", name: "A", slot: 1 },
        { slug: "b", name: "B", slot: 2 },
      ],
      rows: [
        { issue: 1, system: "a" },
        { issue: 2, system: "b", systemArchived: true },
      ],
    });
    const key = "repository/o/a/runs/legend/systems";
    assert.deepEqual(keys(at(key, panel)), [`${key}/system-1`, `${key}/archived`]);
    assert.equal(keys(at("repository/o/a/runs", panel)).at(-1), key);
  });
});
