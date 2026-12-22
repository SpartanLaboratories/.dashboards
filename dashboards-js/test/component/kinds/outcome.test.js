// Holds src/kinds/outcome.js: the two forms of an outcome, frozen, the refusals of failure, and the narrowing of the
// union on success, which the type check holds.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ruleProblem, schemaProblem } from "../../../src/elements/problem.js";
import { failure, success } from "../../../src/kinds/outcome.js";

describe("src/kinds/outcome.js", () => {
  it("builds a success: frozen, with the value given as it is", () => {
    const value = { title: "x" };
    const outcome = success(value);
    assert.deepEqual(outcome, { success: true, value });
    assert.equal(outcome.success && outcome.value, value);
    assert.ok(Object.isFrozen(outcome));
    assert.deepEqual(success(undefined), { success: true, value: undefined });
  });

  it("builds a failure: frozen, with a frozen copy of its list", () => {
    const problems = [ruleProblem("no-board", "", "x"), schemaProblem("type", "/title", "y")];
    const outcome = failure(problems);
    assert.deepEqual(outcome, { success: false, problems });
    assert.ok(!outcome.success && outcome.problems !== problems);
    problems.pop();
    assert.equal(outcome.success ? 0 : outcome.problems.length, 2);
    assert.ok(Object.isFrozen(outcome) && !outcome.success && Object.isFrozen(outcome.problems));
    assert.ok(!outcome.success && outcome.problems.every(Object.isFrozen));
    // A problem written by hand, in either form, is a problem.
    assert.doesNotThrow(() => failure([{ rule: "a", at: "/x", message: "m" }, { keyword: "k", at: "", message: "" }]));
  });

  it("refuses an empty list, a list that is no array and an entry that is no problem", () => {
    assert.throws(() => failure([]), {
      name: "TypeError",
      message: 'failure: the "problems" field must hold 1 entry or more. Received an instance of Array',
    });
    assert.throws(() => failure(/** @type {any} */ (null)), {
      name: "TypeError",
      message: 'failure: the "problems" field must be of type array. Received null',
    });
    for (const entry of [
      null,
      "x",
      {},
      { rule: "", at: "", message: "m" },
      { rule: "a", at: "a", message: "m" },
      { rule: "a", at: "", message: 5 },
      { rule: "a", keyword: "k", at: "", message: "m" },
      { rule: "a", at: "", message: "m", extra: 1 },
    ]) {
      assert.throws(() => failure([ruleProblem("a", "", "m"), /** @type {any} */ (entry)]), {
        name: "TypeError",
        message: /^failure: the "problems\[1\]" field must be a schema problem or a rule problem\. Received /,
      });
    }
  });

  it("refuses a hole in the list as an entry that is no problem", () => {
    assert.throws(() => failure(new Array(1)), {
      name: "TypeError",
      message: 'failure: the "problems[0]" field must be a schema problem or a rule problem. Received undefined',
    });
  });

  it("narrows on success alone, as the type check holds", () => {
    /** @type {import("../../../src/kinds/types.js").Outcome<string>} */
    const outcome = Math.random() < 2 ? success("tree") : failure([ruleProblem("a", "", "m")]);
    // @ts-expect-error: value is read before success is checked.
    assert.equal(outcome.value, "tree");
    if (outcome.success) {
      assert.equal(outcome.value, "tree");
      // @ts-expect-error: a success has no problems.
      assert.equal(outcome.problems, undefined);
    }
  });
});
