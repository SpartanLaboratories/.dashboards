// Holds src/boards/org-work-board/header.js: what the board says it is, its facts in their order, and what its Tiles
// count.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { headerOf } from "../../../../src/boards/org-work-board/header.js";
import { placeOf } from "../../../../src/boards/org-work-board/places.js";
import { at, keys, lines, wordsOf } from "../runs/models.js";
import { boardData, modelOf, repositoryData } from "./models.js";

/** @param {object} [fields] */
function headerFor(fields) {
  const model = modelOf(fields);
  return headerOf(model, placeOf(model));
}

/** @param {object} fields */
const facts = (fields) => lines(at("header/facts", ...headerFor(fields)));

describe("src/boards/org-work-board/header.js", () => {
  it("says what the board is", () => {
    const does = "where each is, what it depends on, what it blocks or enables.";
    const words = "Every planning and development run across the repositories of o";
    const header = headerFor();
    assert.deepEqual(header.map(({ key }) => key), ["header/function", "header/facts", "header/tiles"]);
    assert.equal(wordsOf(at("header/function", ...header)), `${words}: ${does}`);
    const two = headerFor({ organizations: [{ owner: "p", parent: "o" }, { owner: "q" }] });
    assert.equal(wordsOf(at("header/function", ...two)), `${words} and of p, q: ${does}`);
  });

  it("states its facts in order", () => {
    const fields = {
      generated: "2027-01-10T08:15:00Z",
      live: true,
      repositories: [
        repositoryData("a", { board: boardData("o/a"), source: { view: "live" } }),
        repositoryData("b", { board: boardData("o/b"), source: { view: "committed" } }),
        repositoryData("c", { source: { view: "live" } }),
      ],
    };
    assert.deepEqual(facts(fields), [
      "generated 2027-01-10T08:15:00Z",
      "live view 1 of 2 repositories read from their live view",
      "repositories 3 · 2 with work-board data, 1 with none",
      "organizations o",
    ]);
    assert.deepEqual(keys(at("header/facts", ...headerFor(fields))), [
      "header/facts/generated",
      "header/facts/live",
      "header/facts/repositories",
      "header/facts/organizations",
    ]);
  });

  it("leaves out what the data does not give", () => {
    assert.deepEqual(facts({}), ["repositories 0 · 0 with work-board data, 0 with none", "organizations o"]);
  });

  it("marks a sub-organization that has a parent", () => {
    const organizations = [{ owner: "p", parent: "o" }, { owner: "q" }];
    assert.equal(facts({ organizations }).at(-1), "organizations o · p (sub-organization) · q");
  });

  it("counts the runs of every repository", () => {
    /** @param {string} name */
    const board = (name) =>
      repositoryData(name, {
        board: boardData(`o/${name}`, { rows: [{ issue: 1, status: "next" }], roadmap: [{ issue: 9 }] }),
      });
    /** @param {readonly object[]} repositories @param {string} key */
    const words = (repositories, key) => wordsOf(at(key, ...headerFor({ repositories })));
    const [one, two] = [[board("a"), repositoryData("c")], [board("a"), board("b")]];
    assert.equal(words(one, "tile/runs"), "Runs 1 1 tracking issue in 1 repository → next · not started");
    assert.equal(words(two, "tile/runs/note"), "2 tracking issues in 2 repositories");
    assert.equal(words(two, "tile/next"), "Up next 2 a#1 b#1 not started");
  });

  it("counts nothing where no repository has data", () => {
    const tiles = at("header/tiles", ...headerFor({ repositories: [repositoryData("a"), repositoryData("b")] }));
    assert.equal(wordsOf(at("tile/runs/note", tiles)), "0 tracking issues in 0 repositories");
    assert.ok("children" in tiles);
    assert.deepEqual(tiles.children?.map((tile) => "figure" in tile && tile.figure), ["0", "0", "0", "0", "0", "0"]);
  });
});
