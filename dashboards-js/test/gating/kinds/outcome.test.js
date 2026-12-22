// Holds src/kinds/outcome.js to the contract: success takes every valid document of board-elements/1 as it is, and
// failure takes the problems the validation gives for every invalid one, as they are, and refuses a list of none.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validate } from "../../../src/elements/validate.js";
import { failure, success } from "../../../src/kinds/outcome.js";
import { readContractJson, readRecord } from "../contract/support.js";

describe("src/kinds/outcome.js", () => {
  it("takes every valid document of board-elements/1 as it is, in a frozen success", () => {
    for (const entry of readRecord("board-elements", "valid").entries) {
      const document = readContractJson(`fixtures/board-elements/valid/${entry.file}`);
      const outcome = success(document);
      assert.ok(outcome.success && outcome.value === document && Object.isFrozen(outcome), entry.file);
    }
  });

  it("takes the problems of every invalid document of board-elements/1 as they are", () => {
    const { entries } = readRecord("board-elements", "invalid");
    assert.ok(entries.length > 0);
    for (const entry of entries) {
      const problems = validate(readContractJson(`fixtures/board-elements/invalid/${entry.file}`));
      const outcome = failure(problems);
      assert.deepEqual(outcome, { success: false, problems }, entry.file);
    }
  });

  it("refuses a list of no problem", () => {
    assert.throws(() => failure([]), {
      name: "TypeError",
      message: 'failure: the "problems" field must hold 1 entry or more. Received an instance of Array',
    });
  });
});
