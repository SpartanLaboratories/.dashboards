// Holds src/cli/command.js to be pure: the same texts give the same end, whatever was ended between, and none is
// changed.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { done, fileRefused, lineRefused } from "../../../src/cli/command.js";

describe("src/cli/command.js", () => {
  it("gives the same texts the same end, others ended between, and changes none", () => {
    const texts = ["a\u0007", "b\nc", ""];
    const ends = () => [done(texts), fileRefused(texts), lineRefused("d\u0007", texts)];
    const first = ends();
    done(["other"]);
    fileRefused(["other"]);
    lineRefused("other", ["other"]);
    assert.deepEqual(ends(), first);
    assert.deepEqual(texts, ["a\u0007", "b\nc", ""]);
    Object.freeze(texts);
    assert.deepEqual(ends(), first);
  });
});
