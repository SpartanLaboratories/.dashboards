// Holds that src/elements/refusal.js is pure: the same arguments give refusals of the same words that are not the same
// error, and the same renderings, with another call between, and nothing it renders is changed, compared with a copy
// made apart.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  argumentRefusal,
  describeReceived,
  keyRefusal,
  notAFieldRefusal,
  ruleRefusal,
  typeRefusal,
  valueRefusal,
} from "../../../src/elements/refusal.js";

/** @returns {readonly TypeError[]} */
function refusals() {
  return [
    argumentRefusal("Card", null),
    typeRefusal("Card", "text", "string", 5),
    notAFieldRefusal("Card", "tittle"),
    keyRefusal("Card", "key", "a b"),
    valueRefusal("Bar", "parts", "hold 1 entry or more", []),
    ruleRefusal("Text", 'the argument must hold exactly one of "text" and "time"'),
  ];
}

/** @returns {Record<string, unknown>} */
function received() {
  return { kind: "Card", children: [{ kind: "Box" }] };
}

describe("src/elements/refusal.js", () => {
  it("gives refusals of the same words for the same arguments, never the same error, with others between", () => {
    const first = refusals();
    typeRefusal("Box", "key", "string", undefined);
    const second = refusals();
    assert.deepEqual(
      second.map((error) => error.message),
      first.map((error) => error.message),
    );
    second.forEach((error, index) => assert.notEqual(error, first[index]));
  });

  it("renders the same value the same way each time, and changes nothing it renders", () => {
    const value = received();
    const first = [describeReceived(value), describeReceived(-0), describeReceived("x".repeat(200))];
    valueRefusal("Card", "children", "hold no Box", value);
    assert.deepEqual([describeReceived(value), describeReceived(-0), describeReceived("x".repeat(200))], first);
    assert.deepStrictEqual(value, received());
    assert.ok(!Object.isFrozen(value));
  });
});
