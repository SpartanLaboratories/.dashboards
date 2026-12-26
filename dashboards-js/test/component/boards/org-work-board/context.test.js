// Holds src/boards/org-work-board/context.js: the four Cards of the Context, by repository, and its Legend.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { contextPanel } from "../../../../src/boards/org-work-board/context.js";
import { at, elementsOf, keys, lines, wordsOf } from "../runs/models.js";
import { boardData, boardsFrom, repositoryData } from "./models.js";

/** @param {object} [fields] */
function panelOf(fields) {
  const { model, boards } = boardsFrom(fields);
  return contextPanel(model, boards);
}

/** @param {string} name @param {object} [fields] */
const card = (name, fields) => at(`context/${name}`, panelOf(fields));

/** @param {string} name @param {object} [board] @param {object} [fields] */
const drawn = (name, board, fields) => repositoryData(name, { board: boardData(`o/${name}`, board), ...fields });

const ROADMAP = [{ issue: 1, title: "One", state: "OPEN", items: [{ issue: 2, title: "Two", state: "CLOSED" }] }];
const GITHUB = "https://github.com";

describe("src/boards/org-work-board/context.js", () => {
  it("holds four Cards, each with its words for none", () => {
    const panel = panelOf();
    assert.deepEqual([panel.key, panel.text, keys(panel)], ["context", "Context", ["context/cards"]]);
    const cards = at("context/cards", panel);
    assert.deepEqual("place" in cards && cards.place, { kind: "grid", columns: 4 });
    assert.deepEqual(keys(cards), [
      "context/roadmap",
      "context/unscheduled",
      "context/documents",
      "context/not-shown",
    ]);
    assert.deepEqual(lines(cards), [
      "Roadmap 0 tracking issues No tracking issue is open.",
      "Unscheduled issues 0 open Every open issue sits on a roadmap item.",
      "Boards and documents No repository on this board has work-board data.",
      "Not shown 0 entries Every repository of the organization is shown.",
    ]);
  });

  it("groups each Card's lines by repository", () => {
    const fields = {
      repositories: [
        drawn("a", { roadmap: ROADMAP, unscheduled: [{ issue: 3, title: "Three", labels: ["bug", "later"] }] }),
        drawn("b"),
      ],
    };
    const roadmap = card("roadmap", fields);
    const group = "context/roadmap/repository/o/a";
    assert.deepEqual(keys(roadmap), ["context/roadmap/count", group]);
    assert.equal(wordsOf(at("context/roadmap/count", roadmap)), "1 tracking issue");
    assert.deepEqual(keys(at(group, roadmap)), [`${group}/name`, `${group}/#1`, `${group}/#1/#2`]);
    const name = at(`${group}/name`, roadmap);
    assert.deepEqual(["text" in name && name.text, "role" in name && name.role], ["a", "label"]);
    const unscheduled = card("unscheduled", fields);
    assert.deepEqual(lines(unscheduled), ["1 open", "a #3 Three bug · later"]);
    assert.deepEqual(keys(unscheduled), ["context/unscheduled/count", "context/unscheduled/repository/o/a"]);
    assert.deepEqual(keys(card("documents", fields)), [
      "context/documents/repository/o/a",
      "context/documents/repository/o/b",
    ]);
  });

  it("says an entry's state", () => {
    const roadmap = card("roadmap", { repositories: [drawn("a", { roadmap: ROADMAP })] });
    assert.equal(wordsOf(at("context/roadmap/repository/o/a/#1", roadmap)), "#1 One open");
  });

  it("lists each repository's documents and boards", () => {
    const rows = [
      { issue: 1, title: "One" },
      { issue: 2, title: "Two", board: "2-b/dashboard.html" },
    ];
    const entry = {
      links: { repoBoard: "docs/dashboards/index.html", readme: "docs/plans/README.md" },
      boards: { 1: { path: "docs/plans/1-a/dashboard.html", ref: "main" } },
    };
    /** @param {object} fields */
    const documents = (fields) => card("documents", { repositories: [drawn("a", { rows }, { ...entry, ...fields })] });
    const group = "context/documents/repository/o/a";
    /** @param {object} fields */
    const actions = (fields) => {
      const made = documents(fields);
      return ["work-board", "state-board", "readme"].map((name) => at(`${group}/${name}/name`, made).action);
    };
    const branch = documents({ defaultBranch: "main" });
    assert.deepEqual(lines(at(group, branch)), [
      "a",
      "Repository work board every run in the repository",
      "Repository state board the repository as built",
      "docs/plans/README.md how to read an issue board",
      "#1 One issue board",
    ]);
    const workBoard = { kind: "openBoard", board: "o/a/docs/plans/board.json" };
    assert.deepEqual(actions({ defaultBranch: "main" }), [
      workBoard,
      { kind: "openLink", href: `${GITHUB}/o/a/blob/main/docs/dashboards/index.html` },
      { kind: "openLink", href: `${GITHUB}/o/a/blob/main/docs/plans/README.md` },
    ]);
    assert.deepEqual(lines(at(group, documents({}))), lines(at(group, branch)));
    assert.deepEqual(actions({}), [workBoard, undefined, undefined]);
    assert.deepEqual(keys(at(group, card("documents", { repositories: [drawn("a")] }))), [
      `${group}/name`,
      `${group}/work-board`,
    ]);
    // A key of more than 160 characters is none.
    const [owner, name] = ["p".repeat(39), "n".repeat(100)];
    const long = repositoryData(name, { board: boardData(`${owner}/${name}`), defaultBranch: "main" }, owner);
    const line = `context/documents/repository/${owner}/${name}/work-board/name`;
    assert.deepEqual(at(line, card("documents", { repositories: [long] })).action, {
      kind: "openLink",
      href: `${GITHUB}/${owner}/${name}/blob/main/docs/plans/index.html`,
    });
  });

  it("lists the repositories not shown", () => {
    const notShown = [{ repository: "other/x", why: "archived" }, { repository: "other/y" }];
    const both = card("not-shown", { notShown });
    assert.deepEqual(lines(both), ["2 entries", "other/x archived", "other/y"]);
    for (const repository of ["other/x", "other/y"]) {
      assert.deepEqual(at(`context/not-shown/repository/${repository}/name`, both).action, {
        kind: "openLink",
        href: `${GITHUB}/${repository}`,
      });
    }
    assert.equal(lines(card("not-shown", { notShown: [{ repository: "other/y" }] }))[0], "1 entry");
  });

  it("explains each repository's colours", () => {
    const panel = panelOf({
      repositories: [
        drawn("a", {
          systems: [{ slug: "read", name: "Reader", slot: 2 }],
          unscheduled: [{ issue: 1, system: "read" }],
        }),
        drawn("b", { unscheduled: [{ issue: 1 }] }),
      ],
    });
    const legend = at("context/legend", panel);
    assert.deepEqual(keys(panel), ["context/cards", "context/legend"]);
    assert.ok(legend.kind === "Legend" && legend.text === undefined);
    assert.deepEqual(keys(legend), [
      "context/legend/repository/o/a/system-2",
      "context/legend/repository/o/b/neutral",
    ]);
    assert.deepEqual(lines(legend), ["a: Reader", "b: no system recorded"]);
    assert.equal(new Set(elementsOf(panel).map(({ key }) => key)).size, elementsOf(panel).length);
  });
});
