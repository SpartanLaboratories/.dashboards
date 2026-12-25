// Holds src/boards/links.js: what a board calls an issue, and where an address of its data leads.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  boardAction,
  fileAction,
  issueIdentity,
  issueLabel,
  issueUrl,
  keyPrefix,
  pullUrl,
  repoName,
  repositoryPath,
  selectionKey,
} from "../../../src/boards/links.js";

const OWN = "example-owner/example-repo";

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
    // The key's length: 27 characters of the repository, 11 of docs/plans/, 10 of /plan.json, and the folder's.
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
});
