// Holds src/boards/plan-board/header.js: the lines that name the board, each fact with something to say and with
// nothing, and the chain of a tracking issue.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { headerOf } from "../../../../src/boards/plan-board/header.js";
import { at, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

const SHA = "0123456789abcdef";

/** @param {object} [fields] */
const header = (fields = {}) => headerOf(boardOf(fields));

/** @param {object} [fields] */
const facts = (fields = {}) => lines(at("header/facts", ...header(fields)));

describe("src/boards/plan-board/header.js", () => {
  it("names the board and links its issue", () => {
    const drawn = header({ title: "The `board`", issueTitle: "Draw it", function: "It shows `x`" });
    assert.deepEqual(
      drawn.map(({ key }) => key),
      ["header/title", "header/issue", "header/function", "header/facts", "wip"],
    );
    assert.deepEqual(drawn.slice(0, 3).map(wordsOf), ["#1 The board", "Draw it", "It shows x"]);
    assert.deepEqual(at("header/title/number", ...drawn).action, {
      kind: "openLink",
      href: "https://github.com/o/r/issues/1",
    });
    const title = at("header/title/title", ...drawn);
    assert.equal(title.action, undefined);
    assert.equal("role" in title && title.role, "title");
  });

  it("draws each fact with what it has to say", () => {
    const fields = {
      status: "building",
      branch: "feat/x",
      systems: [
        { slug: "a", name: "Alpha", slot: 1, board: "docs/a/index.html" },
        { slug: "b", name: "Beta", status: "planned" },
        { slug: "c", status: "archived" },
      ],
      parent: { issue: 7, board: "../7-x/dashboard.html" },
      fixOf: { issue: "o/lib#8" },
      baseline: { ref: "main", sha: SHA, date: "2026-10-01" },
      asBuilt: { ref: "main", sha: SHA, date: "2026-10-02", pr: 9, version: "1.2.0" },
      wip: { step: "implementation" },
    };
    assert.deepEqual(facts(fields), [
      "status ● building",
      "systems Alpha Beta · planned c · ⊟ archived",
      "part of #7",
      "fix to lib#8",
      "branch feat/x",
      `baseline main ${SHA} 2026-10-01`,
      `as built main ${SHA} 2026-10-02 PR #9`,
      "ships as 1.2.0",
    ]);
    const drawn = header(fields);
    assert.deepEqual(keys(at("header/facts", ...drawn)), [
      "header/facts/status",
      "header/facts/systems",
      "header/facts/parent",
      "header/facts/fix",
      "header/facts/branch",
      "header/facts/baseline",
      "header/facts/as-built",
      "header/facts/version",
    ]);
    const system = at("header/facts/systems/system/a", ...drawn);
    assert.equal(system.tone, "system-1");
    assert.deepEqual(system.action, { kind: "openFile", path: "docs/a/index.html" });
    assert.equal(at("header/facts/parent/chip", ...drawn).action?.kind, "openBoard");
    assert.equal(at("header/facts/fix/chip", ...drawn).action?.kind, "openLink");
    assert.deepEqual(at("header/facts/baseline/code", ...drawn).action, {
      kind: "openLink",
      href: `https://github.com/o/r/commit/${SHA}`,
    });
  });

  it("says what a fact lacks", () => {
    assert.deepEqual(facts(), ["baseline —", "as built — · not landed"]);
    assert.equal(at("header/facts/as-built/text", ...header()).state, "planned");
    assert.deepEqual(facts({ kind: "tracking", closed: {}, wip: { step: "landed" } }), [
      "baseline —",
      "as built — · closed, no merge of its own",
    ]);
    assert.deepEqual(facts({ status: "odd", asBuilt: { into: "feat/x", ref: "main" } }), [
      "status odd",
      "baseline —",
      "as built feat/x",
    ]);
    assert.deepEqual(facts({ baseline: { sha: "v1" }, asBuilt: {} }), ["baseline v1", "as built —"]);
    assert.equal(at("header/facts/baseline/code", ...header({ baseline: { sha: "v1" } })).action, undefined);
    assert.equal(facts({ systems: [{ slug: "a", name: "Alpha" }] })[0], "system Alpha");
  });

  it("draws a tracking board's chain", () => {
    const rows = [
      { id: "a", unit: { n: 1, issue: 5 }, asBuilt: { state: "landed" } },
      { id: "b", unit: { n: 2, issue: "o/lib#6" } },
      { id: "c", unit: { n: 3 } },
      { id: "d", unit: { slug: "four" } },
      { id: "e", unit: {} },
    ];
    const drawn = header({ kind: "tracking", status: "building", rows, wip: { step: "implementation", next: "b" } });
    const chain = at("header/chain", ...drawn);
    assert.deepEqual(lines(chain).slice(0, 2), ["tracking issue · chain", "1 of 5 landed lib#6 up next"]);
    const bar = at("header/chain/bar", chain);
    assert.ok(bar.kind === "StepBar");
    assert.deepEqual(
      bar.steps.map(({ text }) => text),
      ["#5", "lib#6", "3", "four", "e"],
    );
    assert.ok(!keys(at("header/facts", ...drawn)).includes("header/facts/status"));
  });
});
