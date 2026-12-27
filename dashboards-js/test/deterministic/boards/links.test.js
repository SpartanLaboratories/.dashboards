// Holds that src/boards/links.js is pure: each of its functions gives the same name, key, address or action for the
// same arguments, with calls for others between.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  boardAction,
  boardFrom,
  boardLink,
  commitUrl,
  documentKey,
  fileAction,
  fileFrom,
  fileUrl,
  githubFile,
  githubUrl,
  issueIdentity,
  issueLabel,
  issueUrl,
  keyPrefix,
  pathFrom,
  pullUrl,
  repoName,
  repositoryPath,
  selectionKey,
} from "../../../src/boards/links.js";

const OWN = "example-owner/.example";
const OTHER = "o/lib";

const PAGE = Object.freeze({ path: "docs/plans/5-a/dashboard.html", ref: "main" });
const CAPITALS = Object.freeze({ path: "docs/plans/5-A/dashboard.html", ref: "main" });

/** @param {string} path */
const board = (path) => ({ kind: "openBoard", board: path });

/**
 * Calls of each function with what each gives, no two of one function alike, some alike in every argument but one.
 * @type {readonly (readonly (readonly [() => unknown, unknown])[])[]}
 */
const CALLS = [
  [
    [() => repoName(OWN), ".example"],
    [() => repoName(OTHER), "lib"],
  ],
  [
    [() => issueIdentity(5, undefined, OWN), "#5"],
    [() => issueIdentity(6, undefined, OWN), "#6"],
    [() => issueIdentity(5, OTHER, OWN), "o/lib#5"],
    [() => issueIdentity(5, OWN, OTHER), "example-owner/.example#5"],
  ],
  [
    [() => issueLabel(5, undefined, OWN), "#5"],
    [() => issueLabel(6, undefined, OWN), "#6"],
    [() => issueLabel(5, OTHER, OWN), "lib#5"],
    [() => issueLabel(5, OWN, OTHER), ".example#5"],
  ],
  [
    [() => selectionKey(OWN, 5), "example-owner/.example#5"],
    [() => selectionKey(OWN, 6), "example-owner/.example#6"],
    [() => selectionKey(OTHER, 5), "o/lib#5"],
  ],
  [
    [() => issueUrl(OWN, 5), "https://github.com/example-owner/.example/issues/5"],
    [() => issueUrl(OWN, 6), "https://github.com/example-owner/.example/issues/6"],
    [() => issueUrl(OTHER, 5), "https://github.com/o/lib/issues/5"],
  ],
  [
    [() => pullUrl(OWN, 5), "https://github.com/example-owner/.example/pull/5"],
    [() => pullUrl(OWN, 6), "https://github.com/example-owner/.example/pull/6"],
    [() => pullUrl(OTHER, 5), "https://github.com/o/lib/pull/5"],
  ],
  [
    [() => keyPrefix(OWN), "example-owner/!.example"],
    [() => keyPrefix(OTHER), "o/lib"],
  ],
  [
    [() => repositoryPath("../5-a/dashboard.html", true), "docs/plans/5-a/dashboard.html"],
    [() => repositoryPath("../6-b/dashboard.html", true), "docs/plans/6-b/dashboard.html"],
    [() => repositoryPath("../5-a/dashboard.html", false), "docs/5-a/dashboard.html"],
    [() => repositoryPath("../6-b/dashboard.html", false), "docs/6-b/dashboard.html"],
  ],
  [
    [
      () => boardAction("../5-a/dashboard.html", OWN, true),
      board("example-owner/!.example/docs/plans/5-a/plan.json"),
    ],
    [
      () => boardAction("../6-b/dashboard.html", OWN, true),
      board("example-owner/!.example/docs/plans/6-b/plan.json"),
    ],
    [() => boardAction("../5-a/dashboard.html", OWN, false), board("example-owner/!.example/docs/5-a/plan.json")],
    [() => boardAction("../5-a/dashboard.html", OTHER, true), board("o/lib/docs/plans/5-a/plan.json")],
  ],
  [
    [() => fileAction("../5-a/plan.md", true), { kind: "openFile", path: "docs/plans/5-a/plan.md" }],
    [() => fileAction("../6-b/plan.md", true), { kind: "openFile", path: "docs/plans/6-b/plan.md" }],
    [() => fileAction("../5-a/plan.md", false), { kind: "openFile", path: "docs/5-a/plan.md" }],
  ],
  [
    [() => githubUrl("o"), "https://github.com/o"],
    [() => githubUrl(OTHER), "https://github.com/o/lib"],
  ],
  [
    [() => fileUrl(OTHER, "main", "a b.md"), "https://github.com/o/lib/blob/main/a%20b.md"],
    [() => fileUrl(OTHER, "main", "c.md"), "https://github.com/o/lib/blob/main/c.md"],
    [() => fileUrl(OTHER, "feat/x", "a b.md"), "https://github.com/o/lib/blob/feat/x/a%20b.md"],
    [() => fileUrl(OWN, "main", "a b.md"), "https://github.com/example-owner/.example/blob/main/a%20b.md"],
    [() => fileUrl(OTHER, "main", "../c.md"), undefined],
  ],
  [
    [() => documentKey(OWN, "docs/a.json"), "example-owner/!.example/docs/a.json"],
    [() => documentKey(OWN, "docs/b.json"), "example-owner/!.example/docs/b.json"],
    [() => documentKey(OTHER, "docs/a.json"), "o/lib/docs/a.json"],
    [() => documentKey(OTHER, "docs/A.json"), undefined],
  ],
  [
    [() => boardLink(OTHER, PAGE), board("o/lib/docs/plans/5-a/plan.json")],
    [() => boardLink(OWN, PAGE), board("example-owner/!.example/docs/plans/5-a/plan.json")],
    [() => boardLink(OTHER, PAGE, "board.json"), board("o/lib/docs/plans/5-a/board.json")],
    [
      () => boardLink(OTHER, CAPITALS),
      { kind: "openLink", href: "https://github.com/o/lib/blob/main/docs/plans/5-A/dashboard.html" },
    ],
  ],
  [
    [() => pathFrom("docs/plans/5-a", "x.md#a"), "docs/plans/5-a/x.md"],
    [() => pathFrom("docs/plans/5-a", "y.md#a"), "docs/plans/5-a/y.md"],
    [() => pathFrom("", "x.md#a"), "x.md"],
  ],
  [
    [() => boardFrom("docs/plans/5-a", "6-b/dashboard.html", OTHER), board("o/lib/docs/plans/5-a/6-b/plan.json")],
    [() => boardFrom("docs/plans/5-a", "7-c/dashboard.html", OTHER), board("o/lib/docs/plans/5-a/7-c/plan.json")],
    [() => boardFrom("docs/plans", "6-b/dashboard.html", OTHER), board("o/lib/docs/plans/6-b/plan.json")],
    [
      () => boardFrom("docs/plans/5-a", "6-b/dashboard.html", OWN),
      board("example-owner/!.example/docs/plans/5-a/6-b/plan.json"),
    ],
  ],
  [
    [() => fileFrom("docs/plans/5-a", "x.md"), { kind: "openFile", path: "docs/plans/5-a/x.md" }],
    [() => fileFrom("docs/plans/5-a", "y.md"), { kind: "openFile", path: "docs/plans/5-a/y.md" }],
    [() => fileFrom("docs", "x.md"), { kind: "openFile", path: "docs/x.md" }],
  ],
  [
    [() => commitUrl(OTHER, "abc1234"), "https://github.com/o/lib/commit/abc1234"],
    [() => commitUrl(OTHER, "def5678"), "https://github.com/o/lib/commit/def5678"],
    [() => commitUrl(OWN, "abc1234"), "https://github.com/example-owner/.example/commit/abc1234"],
  ],
  [
    [
      () => githubFile("https://github.com/o/lib/blob/main/docs/plans/x.md"),
      { repo: OTHER, ref: "main", path: "docs/plans/x.md" },
    ],
    [
      () => githubFile("https://github.com/o/lib/blob/feat/x/docs/plans/x.md"),
      { repo: OTHER, ref: "feat/x", path: "docs/plans/x.md" },
    ],
    [() => githubFile("https://github.com/o/lib"), undefined],
  ],
];

describe("src/boards/links.js", () => {
  it("gives what it should for the same arguments each time, with calls for others between", () => {
    for (const calls of CALLS) {
      const expected = calls.map(([, given]) => given);
      assert.equal(new Set(expected.map((one) => JSON.stringify(one))).size, calls.length);
      assert.deepEqual(calls.map(([call]) => call()), expected);
      assert.deepEqual(calls.map(([call]) => call()), expected);
      assert.deepEqual(calls.toReversed().map(([call]) => call()), expected.toReversed());
    }
  });
});
