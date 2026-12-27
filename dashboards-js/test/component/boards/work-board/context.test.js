// Holds src/boards/work-board/context.js: the three Cards.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { contextPanel } from "../../../../src/boards/work-board/context.js";
import { boardOf } from "../runs/models.js";
import { at, keys, lines } from "../trees.js";

/** @param {object} [fields] */
function panelOf(fields) {
  const { model, place } = boardOf(fields);
  return contextPanel(model, place);
}

/** @param {string} card @param {object} [fields] */
const card = (card, fields) => at(`context/${card}`, panelOf(fields));

describe("src/boards/work-board/context.js", () => {
  it("holds three Cards, each with its words for none", () => {
    const panel = panelOf();
    assert.deepEqual([panel.key, panel.text, keys(panel)], ["context", "Context", ["context/cards"]]);
    const cards = at("context/cards", panel);
    assert.deepEqual("place" in cards && cards.place, { kind: "grid", columns: 3 });
    assert.deepEqual(lines(cards), [
      "Roadmap 0 items No tracking issue is open.",
      "Unscheduled issues 0 open Every open issue sits on a roadmap item.",
      "Plans and documents Repository state board the repository as built " +
        "docs/plans/README.md how to read an issue board",
    ]);
  });

  it("opens the documents where their links lead, at their old places where the data names none", () => {
    /** @param {object} fields */
    const paths = (fields) => {
      const documents = card("documents", fields);
      return ["state-board", "readme"].map((name) => {
        const { action } = at(`context/documents/${name}/name`, documents);
        return action?.kind === "openFile" ? action.path : action;
      });
    };
    assert.deepEqual(paths({}), ["docs/dashboards/index.html", "docs/plans/README.md"]);
    const links = { repoBoard: "../dashboards/board.html", readme: "README.md" };
    assert.deepEqual(paths({ links }), ["docs/dashboards/board.html", "docs/plans/README.md"]);
    assert.deepEqual(paths({ links, live: {} }), ["docs/plans/dashboards/board.html", "docs/plans/README.md"]);
    assert.deepEqual(paths({ links: { readme: "README.md" } }), [undefined, "docs/plans/README.md"]);
    assert.deepEqual(paths({ links: { repoBoard: "https://example.com/x.html" } }), [undefined, undefined]);
  });

  it("lists the issue boards of the Rows that have a board alone", () => {
    const rows = [{ issue: 1 }, { issue: 2, title: "Two", board: "2-b/dashboard.html" }, { issue: 3, board: "/x" }];
    assert.deepEqual(lines(card("documents", { rows })).slice(2), ["#2 Two issue board", "#3 issue board"]);
  });
});
