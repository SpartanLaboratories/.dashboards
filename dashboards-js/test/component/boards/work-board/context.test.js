// Holds src/boards/work-board/context.js: the three Cards, the footer and the Legend of the systems' colours.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { contextPanel, footerLine, systemsLegend } from "../../../../src/boards/work-board/context.js";
import { at, boardOf, keys, lines, modelOf, wordsOf } from "./models.js";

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

  it("lists the roadmap with each item's state", () => {
    const items = [
      { issue: 2, title: "The `two`", state: "OPEN" },
      { issue: 3, state: "CLOSED", stateReason: "NOT_PLANNED" },
      { issue: 4, repo: "o/lib", title: "Four", state: "CLOSED" },
      { issue: 5 },
    ];
    const rows = [{ issue: 2, board: "2-b/dashboard.html" }];
    const roadmap = card("roadmap", {
      asOf: "2027-03-12T08:15:00Z",
      rows,
      roadmap: [{ issue: 1, title: "One", items }],
    });
    assert.deepEqual(lines(roadmap), [
      "1 item 2027-03-12T08:15:00Z",
      "#1 One",
      "#2 The two open",
      "#3 closed · not planned",
      "lib#4 Four closed",
      "#5",
    ]);
    assert.deepEqual(keys(roadmap).slice(1), [
      "context/roadmap/#1",
      "context/roadmap/#1/#2",
      "context/roadmap/#1/#3",
      "context/roadmap/#1/o/lib#4",
      "context/roadmap/#1/#5",
    ]);
    assert.equal(at("context/roadmap/#1", roadmap).subject, "o/r#1");
    assert.equal(at("context/roadmap/#1/o/lib#4", roadmap).subject, "o/lib#4");
    assert.deepEqual(at("context/roadmap/#1/#2/title", roadmap).action, {
      kind: "openBoard",
      board: "o/r/docs/plans/2-b/plan.json",
    });
    assert.equal(
      wordsOf(at("context/roadmap/count", card("roadmap", { roadmap: [{ issue: 1 }, { issue: 2 }] }))),
      "2 items",
    );
  });

  it("lists the issues on no roadmap with their system's colour and their labels", () => {
    const unscheduled = card("unscheduled", {
      asOf: "2027-03-12",
      systems: [{ slug: "a", slot: 3 }],
      unscheduled: [{ issue: 5, title: "Five", labels: ["bug", "good first issue"], system: "a" }, { issue: 6 }],
    });
    assert.deepEqual(lines(unscheduled), ["2 open 2027-03-12", "#5 Five bug · good first issue", "#6"]);
    assert.deepEqual(keys(at("context/unscheduled/#5", unscheduled)), [
      "context/unscheduled/#5/system",
      "context/unscheduled/#5/number",
      "context/unscheduled/#5/title",
      "context/unscheduled/#5/labels",
    ]);
    assert.equal(at("context/unscheduled/#5/system", unscheduled).tone, "system-3");
    assert.equal(at("context/unscheduled/#6/system", unscheduled).tone, undefined);
    assert.equal(at("context/unscheduled/#6", unscheduled).subject, "o/r#6");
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

  it("lists each issue board", () => {
    const rows = [{ issue: 1 }, { issue: 2, title: "Two", board: "2-b/dashboard.html" }, { issue: 3, board: "/x" }];
    const documents = card("documents", { rows });
    assert.deepEqual(lines(documents).slice(2), ["#2 Two issue board", "#3 issue board"]);
    assert.equal(at("context/documents/#2", documents).subject, "o/r#2");
  });

  it("names the file the board is made from, and what is right where the two differ", () => {
    for (const [fields, path] of /** @type {const} */ ([
      [{}, "docs/plans/board.json"],
      [{ live: {} }, "docs/plans/.live/board.json"],
    ])) {
      const [line, authority] = footerLine(modelOf(fields));
      assert.ok(line !== undefined && authority !== undefined);
      assert.equal(wordsOf(line), `Corresponds to ${path}`);
      assert.deepEqual(at("footer/line/file", line).action, { kind: "openFile", path });
      assert.equal(wordsOf(authority), "Code and the Markdown beside this board are authoritative on any conflict.");
    }
  });

  it("explains the systems' colours, the names of one in the order they were drawn", () => {
    assert.equal(systemsLegend(modelOf()), undefined);
    const systems = [
      { slug: "a", name: "A", slot: 2 },
      { slug: "b", name: "b", top: "B", slot: 2 },
      { slug: "c", name: "C", slot: 10 },
      { slug: "d", name: "Internal Tooling" },
      { slug: "e", name: "E", slot: 1 },
      { slug: "f", slot: 3 },
      { slug: "g", name: "G", slot: 4 },
    ];
    const rows = [
      { system: "d" },
      { system: "c" },
      { system: "b" },
      { system: "a" },
      { system: "b" },
      { system: "gone" },
      { system: "g", systemArchived: true },
    ].map((row, index) => ({ issue: index + 1, ...row }));
    const legend = systemsLegend(
      modelOf({
        systems,
        rows,
        unscheduled: [
          { issue: 9, system: "e" },
          { issue: 10, system: "f" },
        ],
      }),
    );
    assert.equal(legend?.text, "Systems");
    assert.deepEqual(lines(legend), [
      "E",
      "B, A",
      "f",
      "C",
      "Internal Tooling",
      "no system colour",
      "⊟ archived, its system is archived: no longer developed, no colour of its own",
    ]);
    assert.deepEqual(keys(legend), [
      "legend/systems/system-1",
      "legend/systems/system-2",
      "legend/systems/system-3",
      "legend/systems/system-10",
      "legend/systems/plain",
      "legend/systems/neutral",
      "legend/systems/archived",
    ]);
  });
});
