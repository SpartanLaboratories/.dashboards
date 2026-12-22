// Holds src/elements/refusal.js: how what was received is rendered, and the exact words of each refusal.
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

describe("src/elements/refusal.js", () => {
  it("renders what was received as Node renders it", () => {
    function named() {}
    /** @type {readonly (readonly [unknown, string])[]} */
    const rendered = [
      [undefined, "undefined"],
      [null, "null"],
      [5, "type number (5)"],
      [-0, "type number (-0)"],
      ["x", 'type string ("x")'],
      [true, "type boolean (true)"],
      [10n, "type bigint (10n)"],
      [Symbol("x"), "type symbol (Symbol(x))"],
      [named, "function named"],
      [
        (() => () => {})(),
        "function (anonymous)",
      ],
      [[], "an instance of Array"],
      [{}, "an instance of Object"],
      [new Date(0), "an instance of Date"],
      [Object.create(null), "an object with no prototype"],
    ];
    for (const [value, expected] of rendered) {
      assert.equal(describeReceived(value), expected);
    }
    const long = describeReceived("a".repeat(200));
    const rendering = `type string ("${"a".repeat(200)}")`;
    assert.equal(long, `${rendering.slice(0, 128)}...`, "a rendering is cut at 128 characters");
    const most = `type string ("${"a".repeat(112)}")`;
    assert.equal(most.length, 128);
    assert.equal(describeReceived("a".repeat(112)), most, "a rendering of 128 characters is not cut");
  });

  it("words each refusal exactly as the constructors' table does", () => {
    /** @type {readonly (readonly [TypeError, string])[]} */
    const words = [
      [
        typeRefusal("Card", "text", "string", undefined),
        'Card: the "text" field must be of type string. Received undefined',
      ],
      [
        typeRefusal("Card", "text", "string", 5),
        'Card: the "text" field must be of type string. Received type number (5)',
      ],
      [notAFieldRefusal("Card", "tittle"), 'Card: the "tittle" field is not a field of Card'],
      [argumentRefusal("Card", null), "Card: the argument must be of type object. Received null"],
      [
        keyRefusal("Card", "key", "a b"),
        'Card: the "key" field must be a key (one character or more, none of them white space). Received "a b"',
      ],
      [
        valueRefusal("Box", "corners", 'be one of "square", "rounded" or "round"', "bevelled"),
        'Box: the "corners" field must be one of "square", "rounded" or "round". Received "bevelled"',
      ],
      [
        valueRefusal("Text", "time", "be a whole-second UTC stamp that names an instant", "2026-02-30T14:07:00Z"),
        'Text: the "time" field must be a whole-second UTC stamp that names an instant. ' +
          'Received "2026-02-30T14:07:00Z"',
      ],
      [
        valueRefusal("StatBar", "total", "be a whole number of 1 or more", 0),
        'StatBar: the "total" field must be a whole number of 1 or more. Received 0',
      ],
      [
        valueRefusal("StatBar", "value", "be a whole number of 0 or more", -0),
        'StatBar: the "value" field must be a whole number of 0 or more. Received -0',
      ],
      [
        valueRefusal("Bar", "parts", "hold 1 entry or more", []),
        'Bar: the "parts" field must hold 1 entry or more. Received an instance of Array',
      ],
      [
        valueRefusal("Text", "text", "be short", "a".repeat(200)),
        `Text: the "text" field must be short. Received "${"a".repeat(127)}...`,
      ],
      [
        valueRefusal("setSwitch", "on", "be false", true),
        'setSwitch: the "on" field must be false. Received true',
      ],
      [
        ruleRefusal("Text", 'the argument must hold exactly one of "text" and "time"'),
        'Text: the argument must hold exactly one of "text" and "time"',
      ],
      [
        ruleRefusal("StatBar", 'the "value" field must not be above "total"'),
        'StatBar: the "value" field must not be above "total"',
      ],
    ];
    for (const [error, message] of words) {
      assert.ok(error instanceof TypeError, `${message} is a TypeError`);
      assert.equal(error.message, message);
    }
  });
});
