// Holds src/cli/problems.js: the line of a problem, by a rule or by a schema's keyword, at a place or at the document.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { problemLine } from "../../../src/cli/problems.js";

describe("src/cli/problems.js", () => {
  it("names a rule and its place", () => {
    const problem = { rule: "key-once", at: "/header/1/key", message: "stands twice" };
    assert.equal(problemLine(problem), "  key-once at /header/1/key: stands twice");
  });

  it("names a schema's keyword and its place", () => {
    const problem = { keyword: "required", at: "/header/1", message: "lacks text" };
    assert.equal(problemLine(problem), "  required at /header/1: lacks text");
  });

  it("calls the place of the whole document the document", () => {
    const problem = { rule: "field-required", at: "", message: 'must hold the field "repo"' };
    assert.equal(problemLine(problem), '  field-required at the document: must hold the field "repo"');
  });
});
