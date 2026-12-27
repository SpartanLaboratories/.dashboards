// Holds src/boards/links.js: what a board calls an issue, where an address of its data leads, and what opens the
// board and the files of any repository.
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

const OWN = "example-owner/example-repo";
const FOLDER = "docs/plans/1-a";

describe("src/boards/links.js", () => {
  it("names an issue of the board's repository by its number, and one of another by its repository too", () => {
    for (const repo of [undefined, OWN]) {
      assert.equal(issueIdentity(47, repo, OWN), "#47");
      assert.equal(issueLabel(47, repo, OWN), "#47");
    }
    assert.equal(issueIdentity(5, "other-owner/.example", OWN), "other-owner/.example#5");
    assert.equal(issueLabel(5, "other-owner/.example", OWN), ".example#5");
    assert.equal(repoName("other-owner/.example"), ".example");
    assert.equal(selectionKey(OWN, 47), "example-owner/example-repo#47");
    assert.equal(issueUrl(OWN, 47), "https://github.com/example-owner/example-repo/issues/47");
    assert.equal(pullUrl(OWN, 52), "https://github.com/example-owner/example-repo/pull/52");
  });

  it("marks the repository of a key as the contract has it", () => {
    assert.equal(keyPrefix("Example-Owner/Example-Repo"), "example-owner/example-repo");
    assert.equal(keyPrefix("other-owner/.example"), "other-owner/!.example");
    assert.equal(keyPrefix("other-owner/_x"), "other-owner/!_x");
    assert.equal(keyPrefix("other-owner/-x"), "other-owner/!-x");
    assert.equal(keyPrefix("other-owner/CON"), "other-owner/!con");
    assert.equal(keyPrefix("other-owner/com1.x"), "other-owner/!com1.x");
    assert.equal(keyPrefix("other-owner/console"), "other-owner/console");
  });

  it("resolves an address to a path of the repository", () => {
    /** @type {readonly (readonly [string, boolean, string | undefined])[]} */
    const cases = [
      ["55-a/dashboard.html", false, "docs/plans/55-a/dashboard.html"],
      ["55-a/dashboard.html", true, "docs/plans/55-a/dashboard.html"],
      ["../a.html", false, "docs/a.html"],
      ["../a.html", true, "docs/plans/a.html"],
      ["../../dashboards/index.html", true, "docs/dashboards/index.html"],
      ["view/x.html", true, "docs/plans/x.html"],
      ["view/x.html", false, "docs/plans/view/x.html"],
      ["./x.html", true, "docs/plans/x.html"],
      ["a/./b/../x.html", false, "docs/plans/a/x.html"],
      ["../../../x.html", false, undefined],
      ["../../x.html", false, "x.html"],
      ["file:///home/example/docs/plans/old/docs/plans/55-a/dashboard.html", false, "docs/plans/55-a/dashboard.html"],
      ["FILE:///home/example/docs/plans/.live/view/55-a/x.html", false, "docs/plans/55-a/x.html"],
      ["file:///home/example/x.html", false, undefined],
      ["file:///home/%20/docs/plans/x.html", false, "docs/plans/x.html"],
      ["file:///home/example/docs/plans/a%20b.html", false, undefined],
      ["https://example.com/docs/plans/x.html", false, undefined],
      ["/x.html", false, undefined],
      ["\\x.html", false, undefined],
    ];
    for (const [address, live, path] of cases) {
      assert.equal(repositoryPath(address, live), path, `${address}${live ? ", live" : ""}`);
    }
  });

  it("opens a board by its key, else by its page's file, and nothing for an address with no path", () => {
    const board = "example-owner/example-repo/docs/plans/55-client/plan.json";
    assert.deepEqual(boardAction("55-client/dashboard.html", OWN, false), { kind: "openBoard", board });
    assert.deepEqual(boardAction("../55-client/dashboard.html", OWN, true), { kind: "openBoard", board });
    assert.deepEqual(boardAction("x/dashboard.html", "Other-Owner/.Example", false), {
      kind: "openBoard",
      board: "other-owner/!.example/docs/plans/x/plan.json",
    });
    assert.deepEqual(boardAction("55-Client/dashboard.html", OWN, false), {
      kind: "openFile",
      path: "docs/plans/55-Client/dashboard.html",
    });
    // The key's length: 27 characters of the repository and its slash, 11 of docs/plans/, 10 of /plan.json, and the
    // folder's.
    const longest = "a".repeat(160 - 27 - 11 - 10);
    assert.equal(boardAction(`${longest}/dashboard.html`, OWN, false)?.kind, "openBoard");
    assert.equal(boardAction(`${longest}a/dashboard.html`, OWN, false)?.kind, "openFile");
    for (const address of ["https://example.com/dashboard.html", "../../../x/dashboard.html", "a//b\\c.html"]) {
      assert.equal(boardAction(address, OWN, false), undefined, address);
    }
  });

  it("opens the file a relative address leads to alone", () => {
    assert.deepEqual(fileAction("../README.md", true), { kind: "openFile", path: "docs/plans/README.md" });
    assert.equal(fileAction("file:///home/example/docs/plans/README.md", false), undefined);
    assert.equal(fileAction("../../..", false), undefined);
  });

  it("gives the page of an owner and of a repository", () => {
    assert.equal(githubUrl("o"), "https://github.com/o");
    assert.equal(githubUrl("o/r"), "https://github.com/o/r");
  });

  it("gives a file's page at a branch", () => {
    assert.equal(
      fileUrl("o/r", "main", "docs/plans/README.md"),
      "https://github.com/o/r/blob/main/docs/plans/README.md",
    );
  });

  it("escapes each segment and keeps each '/'", () => {
    assert.equal(
      fileUrl("o/r", "feat/a b#c?", "docs/ü(1)!.md"),
      "https://github.com/o/r/blob/feat/a%20b%23c%3F/docs/%C3%BC(1)!.md",
    );
  });

  it("gives no address for what makes none", () => {
    assert.equal(fileUrl("o/r", undefined, "a"), undefined);
    assert.equal(fileUrl("o/r", "main", undefined), undefined);
    for (const text of ["../x", "a\\b", "a//b", "/a", "\ud800"]) {
      assert.equal(fileUrl("o/r", text, "a"), undefined, `ref ${JSON.stringify(text)}`);
      assert.equal(fileUrl("o/r", "main", text), undefined, `path ${JSON.stringify(text)}`);
    }
  });

  it("gives a key at 160 characters and none at 161", () => {
    // The key's length: 4 characters of o/r/, 5 of .json, and the file's name.
    const name = "a".repeat(160 - 4 - 5);
    assert.equal(documentKey("o/r", `${name}.json`), `o/r/${name}.json`);
    assert.equal(documentKey("o/r", `${name}a.json`), undefined);
  });

  it("gives no key for a capital letter", () => {
    assert.equal(documentKey("o/r", "docs/plans/5-Shared-names/plan.json"), undefined);
  });

  it("opens a board by the key beside its page", () => {
    assert.deepEqual(boardLink("o/r", { path: "docs/plans/7-a/dashboard.html", ref: "main" }), {
      kind: "openBoard",
      board: "o/r/docs/plans/7-a/plan.json",
    });
  });

  it("puts '!' before a marked name, and takes another data file", () => {
    assert.deepEqual(boardLink("o/.x", { path: "docs/plans/index.html" }, "board.json"), {
      kind: "openBoard",
      board: "o/!.x/docs/plans/board.json",
    });
  });

  it("opens the page where the folder makes no key", () => {
    assert.deepEqual(boardLink("o/r", { path: "docs/plans/5-A/dashboard.html", ref: "feat/5-a" }), {
      kind: "openLink",
      href: "https://github.com/o/r/blob/feat/5-a/docs/plans/5-A/dashboard.html",
    });
  });

  it("opens nothing where neither can be made", () => {
    assert.equal(boardLink("o/r", { path: "docs/plans/5-A/dashboard.html" }), undefined);
    assert.equal(boardLink("o/r", { ref: "main" }), undefined);
    for (const path of ["https://example.com/x.html", "../x/dashboard.html"]) {
      assert.equal(boardLink("o/r", { path, ref: "main" }), undefined, path);
    }
  });

  it("reads a path from a folder, up to the address's anchor", () => {
    /** @type {readonly (readonly [string, string])[]} */
    const paths = [
      ["x.md", "docs/plans/1-a/x.md"],
      ["../x.md", "docs/plans/x.md"],
      ["../../x/y.md", "docs/x/y.md"],
      ["../../../x.md", "x.md"],
      ["./x", "docs/plans/1-a/x"],
      ["x.md#a", "docs/plans/1-a/x.md"],
      // A path below docs/plans/.live/view/ reads as below docs/plans/.
      ["../.live/view/2-b/plan.md", "docs/plans/2-b/plan.md"],
    ];
    for (const [address, path] of paths) {
      assert.equal(pathFrom(FOLDER, address), path);
    }
    assert.equal(pathFrom("", "x.md"), "x.md");
  });

  it("gives no path for an address that leads nowhere in the repository", () => {
    for (const address of ["../../../../x.md", "https://e.example/x", "/x", "\\x", "#a", ""]) {
      assert.equal(pathFrom(FOLDER, address), undefined, address);
    }
  });

  it("opens a board from a folder by the key beside its page, or its page where the folder makes no key", () => {
    assert.deepEqual(boardFrom(FOLDER, "2-b/dashboard.html", "o/r"), {
      kind: "openBoard",
      board: "o/r/docs/plans/1-a/2-b/plan.json",
    });
    assert.deepEqual(boardFrom(FOLDER, "9-Page-Marks/dashboard.html", "o/r"), {
      kind: "openFile",
      path: "docs/plans/1-a/9-Page-Marks/dashboard.html",
    });
    assert.equal(boardFrom(FOLDER, "../../../../x.html", "o/r"), undefined);
  });

  it("opens a file from a folder, and gives a commit's address", () => {
    assert.deepEqual(fileFrom(FOLDER, "plan.md#x"), { kind: "openFile", path: "docs/plans/1-a/plan.md" });
    assert.equal(commitUrl("o/r", "abc1234"), "https://github.com/o/r/commit/abc1234");
  });

  it("reads a file's page on GitHub, its path from the first docs/plans/ on", () => {
    assert.deepEqual(githubFile("https://github.com/o/r/blob/feat/x/docs/plans/1-a/dashboard.html"), {
      repo: "o/r",
      ref: "feat/x",
      path: "docs/plans/1-a/dashboard.html",
    });
    assert.deepEqual(githubFile("https://github.com/o/r/blob/main/docs/plans/1-a/docs/plans/x.md"), {
      repo: "o/r",
      ref: "main",
      path: "docs/plans/1-a/docs/plans/x.md",
    });
  });

  it("reads no other address as a file's page", () => {
    const page = "https://github.com/o/r/blob/main/docs/plans/1-a/x.md";
    for (const address of [
      "https://github.com/o/r/tree/main/docs/plans/1-a",
      page.replace("github.com", "example.com"),
      page.replace("x.md", "x%20y.md"),
      `${page}?a`,
      `${page}#a`,
    ]) {
      assert.equal(githubFile(address), undefined, address);
    }
  });
});
