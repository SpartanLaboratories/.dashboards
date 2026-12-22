// Holds that src/kinds/outcome.js is pure: the same arguments give equal outcomes that are not the same object, with
// another call between, and the list of problems given to failure is not changed, compared with a copy made apart.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { failure, success } from "../../../src/kinds/outcome.js";

/** @returns {{ rule: string; at: string; message: string }[]} */
function problems() {
  return [
    { rule: "no-board", at: "", message: "x" },
    { rule: "no-row", at: "/rows/0", message: "y" },
  ];
}

describe("src/kinds/outcome.js", () => {
  it("gives equal outcomes for the same arguments, never the same object, with another call between", () => {
    const first = failure(problems());
    failure([{ rule: "other", at: "", message: "z" }]);
    const second = failure(problems());
    assert.deepStrictEqual(second, first);
    assert.notEqual(second, first);
    const value = { title: "x" };
    assert.deepStrictEqual(success(value), success(value));
    assert.notEqual(success(value), success(value));
  });

  it("changes nothing in the list of problems, and freezes none of it", () => {
    const list = problems();
    failure(list);
    assert.deepStrictEqual(list, problems());
    assert.ok(!Object.isFrozen(list) && list.every((entry) => !Object.isFrozen(entry)));
  });
});
