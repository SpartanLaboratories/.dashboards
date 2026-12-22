// Holds src/elements/build.js: the writer's form of what it builds, its refusals and their words, the copy it makes and
// the freeze at every depth, the entries it takes as they are, and the rules within one element.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build, copyFrozen } from "../../../src/elements/build.js";

/**
 * Whether a value is frozen, and every object and list it holds.
 * @param {unknown} value
 * @returns {boolean}
 */
function deeplyFrozen(value) {
  if (typeof value !== "object" || value === null) {
    return true;
  }
  return Object.isFrozen(value) && Object.values(value).every(deeplyFrozen);
}

/**
 * Asserts that a call throws a TypeError with exactly a message.
 * @param {() => unknown} call
 * @param {string} message
 */
function refuses(call, message) {
  assert.throws(call, (error) => {
    assert.ok(error instanceof TypeError, `a TypeError, and it is ${String(error)}`);
    assert.equal(error.message, message);
    return true;
  });
}

describe("src/elements/build.js", () => {
  it("writes kind first and the fields in the schema's order, whatever order the argument holds them in", () => {
    const value = build("Card", { text: "Summary", children: [], tone: "good", key: "card" });
    assert.deepEqual(Object.keys(value), ["kind", "key", "tone", "text", "children"]);
    const board = build("boardElements", { footer: [], title: "A board", kind: "work-board" });
    assert.deepEqual(Object.keys(board), ["schema", "kind", "title", "footer"]);
    assert.equal(board["schema"], "board-elements/1");
  });

  it("leaves out each field at its default, and an undefined field; keeps an empty list", () => {
    /** @type {readonly (readonly [string, Record<string, unknown>, Record<string, unknown>])[]} */
    const defaults = [
      ["Box", { key: "b", tone: "neutral", state: "live", corners: "square" }, { kind: "Box", key: "b" }],
      ["Text", { key: "t", text: "x", role: "body" }, { kind: "Text", key: "t", text: "x" }],
      ["Line", { key: "l", heads: "none", curved: false }, { kind: "Line", key: "l" }],
      [
        "Group",
        { key: "g", place: { kind: "column" }, background: false, scroll: false, children: [] },
        { kind: "Group", key: "g", children: [] },
      ],
      ["Disclosure", { key: "d", text: "x", open: false }, { kind: "Disclosure", key: "d", text: "x" }],
      ["Switch", { key: "s", text: "x", on: false }, { kind: "Switch", key: "s", text: "x" }],
      [
        "StepBar",
        { key: "s", steps: [{ key: "a", status: "todo" }, { key: "b", status: "done" }] },
        { kind: "StepBar", key: "s", steps: [{ key: "a" }, { key: "b", status: "done" }] },
      ],
      ["Card", { key: "c", text: "x", subject: undefined, children: undefined }, { kind: "Card", key: "c", text: "x" }],
    ];
    for (const [name, fields, expected] of defaults) {
      assert.deepEqual(build(name, fields), expected, `${name} leaves its defaults out`);
    }
  });

  it("leaves out the tone of a mark, a part, a slot and a side that is the tone of the element that holds it", () => {
    assert.deepEqual(
      build("Bar", {
        key: "b",
        tone: "good",
        marks: [{ kind: "Ring", tone: "good" }, { kind: "Pulse", tone: "warning" }],
        parts: [
          { key: "p", value: 1, tone: "good" },
          { key: "q", value: 2, tone: "warning" },
        ],
      }),
      {
        kind: "Bar",
        key: "b",
        tone: "good",
        marks: [{ kind: "Ring" }, { kind: "Pulse", tone: "warning" }],
        parts: [
          { key: "p", value: 1 },
          { key: "q", value: 2, tone: "warning" },
        ],
      },
    );
    // An element that writes no tone holds the default, neutral.
    assert.deepEqual(
      build("SlotBar", { key: "s", max: 2, slots: [{ key: "a", tone: "neutral" }, { key: "b", tone: "good" }] }),
      { kind: "SlotBar", key: "s", max: 2, slots: [{ key: "a" }, { key: "b", tone: "good" }] },
    );
    assert.deepEqual(
      build("DualStatePill", {
        key: "d",
        tone: "accent",
        first: { text: "on", tone: "accent" },
        second: { text: "off", tone: "critical" },
      }),
      {
        kind: "DualStatePill",
        key: "d",
        tone: "accent",
        first: { text: "on" },
        second: { text: "off", tone: "critical" },
      },
    );
  });

  it("refuses at the first break, with the words of the constructors' table", () => {
    refuses(() => build("Card", { key: "c" }), 'Card: the "text" field must be of type string. Received undefined');
    refuses(
      () => build("Card", { key: "c", text: 5 }),
      'Card: the "text" field must be of type string. Received type number (5)',
    );
    // A field the form lacks is refused before a missing one.
    refuses(() => build("Card", { key: "c", tittle: "x" }), 'Card: the "tittle" field is not a field of Card');
    refuses(
      () => build("Card", { kind: "Card", key: "c", text: "x" }),
      'Card: the "kind" field is not a field of Card',
    );
    refuses(() => build("Card", null), "Card: the argument must be of type object. Received null");
    refuses(() => build("Card", []), "Card: the argument must be of type object. Received an instance of Array");
    refuses(
      () => build("Card", { key: "a b", text: "x" }),
      'Card: the "key" field must be a key (one character or more, none of them white space). Received "a b"',
    );
    refuses(
      () => build("Box", { key: "b", corners: "bevelled" }),
      'Box: the "corners" field must be one of "square", "rounded" or "round". Received "bevelled"',
    );
    refuses(
      () => build("Text", { key: "t", time: "2026-02-30T14:07:00Z" }),
      'Text: the "time" field must be a whole-second UTC stamp that names an instant. Received "2026-02-30T14:07:00Z"',
    );
    refuses(
      () => build("StatBar", { key: "s", value: 0, total: 0 }),
      'StatBar: the "total" field must be a whole number of 1 or more. Received 0',
    );
    refuses(
      () => build("Bar", { key: "b", parts: [] }),
      'Bar: the "parts" field must hold 1 entry or more. Received an instance of Array',
    );
    refuses(
      () => build("Bar", { key: "b", parts: [{ key: "p", value: 1 }, { key: "q", value: 2.5 }] }),
      'Bar: the "parts[1].value" field must be a whole number of 0 or more. Received 2.5',
    );
    refuses(
      () => build("Card", { key: "c", text: "x", at: { x: 1, z: 2 } }),
      'Card: the "at.z" field is not a field of point',
    );
  });

  it("refuses an undefined entry of a list, a value that is no object for an object, and no argument", () => {
    refuses(
      () => build("Card", { key: "c", text: "x", children: [undefined] }),
      'Card: the "children[0]" field must be of type object. Received undefined',
    );
    refuses(
      () => build("select", { keys: ["a", undefined] }),
      'select: the "keys[1]" field must be of type string. Received undefined',
    );
    refuses(
      () => build("Card", { key: "c", text: "x", at: 5 }),
      'Card: the "at" field must be of type object. Received type number (5)',
    );
    refuses(
      () => build("Bar", { key: "b", parts: [5] }),
      'Bar: the "parts[0]" field must be of type object. Received type number (5)',
    );
    refuses(() => build("Card", undefined), "Card: the argument must be of type object. Received undefined");
  });

  it("refuses a value of the wrong type for a number, a name, a pattern and a child's kind", () => {
    refuses(
      () => build("StatBar", { key: "s", value: "3", total: 5 }),
      'StatBar: the "value" field must be of type number. Received type string ("3")',
    );
    refuses(
      () => build("Box", { key: "b", tone: 5 }),
      'Box: the "tone" field must be of type string. Received type number (5)',
    );
    refuses(
      () => build("Text", { key: "t", time: 5 }),
      'Text: the "time" field must be of type string. Received type number (5)',
    );
    refuses(
      () => build("Card", { key: "c", text: "x", children: [{ kind: 5, key: "b" }] }),
      'Card: the "children[0]" field must be an element. Received an instance of Object',
    );
  });

  it("names the type of a missing field in the words number, boolean and array", () => {
    refuses(
      () => build("StatBar", { key: "s", total: 5 }),
      'StatBar: the "value" field must be of type number. Received undefined',
    );
    refuses(
      () => build("setSwitch", { target: "s" }),
      'setSwitch: the "on" field must be of type boolean. Received undefined',
    );
    refuses(() => build("Bar", { key: "b" }), 'Bar: the "parts" field must be of type array. Received undefined');
  });

  it("builds a mark shared by two elements, which is no value that holds itself", () => {
    const ring = { kind: "Ring", tone: "good" };
    const children = [
      { kind: "Box", key: "a", marks: [ring] },
      { kind: "Box", key: "b", marks: [ring] },
    ];
    const expected = [
      { kind: "Box", key: "a", marks: [ring] },
      { kind: "Box", key: "b", marks: [ring] },
    ];
    assert.deepEqual(build("Group", { key: "g", children })["children"], expected);
    // The two in one child, copied whole.
    const card = build("Card", { key: "c", text: "x", children: [{ kind: "Group", key: "g", children }] });
    assert.deepEqual(card["children"], [{ kind: "Group", key: "g", children: expected }]);
  });

  it("takes an argument with no prototype as a plain object", () => {
    const fields = Object.assign(Object.create(null), { key: "c", text: "x" });
    assert.deepEqual(build("Card", fields), { kind: "Card", key: "c", text: "x" });
  });

  it("leaves out an undefined member at every depth of an entry it takes as it is", () => {
    const card = build("Card", {
      key: "c",
      text: "x",
      children: [{ kind: "Box", key: "b", tone: undefined, marks: [{ kind: "Ring", tone: undefined }] }],
    });
    assert.deepStrictEqual(card["children"], [{ kind: "Box", key: "b", marks: [{ kind: "Ring" }] }]);
    const copied = /** @type {{ readonly a: object }} */ (copyFrozen({ a: { b: undefined, c: 1 } }, "v", "T"));
    assert.ok(!Object.hasOwn(copied.a, "b"));
  });

  it("leaves out the holder's tone in a mark alone of the entries it takes as they are, and in tone alone", () => {
    assert.deepStrictEqual(
      build("Card", { key: "c", tone: "good", text: "x", children: [{ kind: "Box", key: "b", tone: "good" }] }),
      { kind: "Card", key: "c", tone: "good", text: "x", children: [{ kind: "Box", key: "b", tone: "good" }] },
    );
    assert.deepStrictEqual(build("Bar", { key: "b", tone: "good", parts: [{ key: "good", value: 1, text: "good" }] }), {
      kind: "Bar",
      key: "b",
      tone: "good",
      parts: [{ key: "good", value: 1, text: "good" }],
    });
  });

  it("refuses a key of a data document longer than 160 characters, and a list field given an object", () => {
    const board = `o/r/${"a".repeat(151)}.json`;
    assert.equal(board.length, 160);
    assert.deepEqual(build("openBoard", { board }), { kind: "openBoard", board });
    refuses(
      () => build("openBoard", { board: `o/r/${"a".repeat(152)}.json` }),
      `openBoard: the "board" field must be 160 characters long or less. Received "o/r/${"a".repeat(123)}...`,
    );
    refuses(
      () => build("Bar", { key: "b", parts: {} }),
      'Bar: the "parts" field must be of type array. Received an instance of Object',
    );
  });

  it("refuses a hole in a list as an entry that is undefined, at every depth", () => {
    refuses(
      () => build("select", { keys: new Array(1) }),
      'select: the "keys[0]" field must be of type string. Received undefined',
    );
    const parts = [{ key: "p", value: 1 }];
    parts.length = 2;
    refuses(
      () => build("Bar", { key: "b", parts }),
      'Bar: the "parts[1]" field must be of type object. Received undefined',
    );
    refuses(
      () => build("Card", { key: "c", text: "x", children: new Array(2) }),
      'Card: the "children[0]" field must be of type object. Received undefined',
    );
    refuses(
      () => build("boardElements", { kind: "work-board", title: "x", header: new Array(1) }),
      'boardElements: the "header[0]" field must be of type object. Received undefined',
    );
    refuses(
      () => build("Card", { key: "c", text: "x", children: [{ kind: "Group", key: "g", children: new Array(1) }] }),
      'Card: the "children[0].children[0]" field must be plain JSON. Received undefined',
    );
  });

  it("copies its argument, shares nothing with it, and freezes the value at every depth", () => {
    const parts = [{ key: "p", value: 1 }];
    const child = { kind: "Chip", key: "chip", text: "x", marks: [{ kind: "Ring" }] };
    const children = [child];
    const bar = build("Bar", { key: "b", parts });
    const card = build("Card", { key: "c", text: "x", children });
    parts.push({ key: "q", value: 2 });
    children.push({ kind: "Chip", key: "other", text: "y", marks: [] });
    child.text = "changed";
    assert.deepEqual(bar, { kind: "Bar", key: "b", parts: [{ key: "p", value: 1 }] });
    assert.deepEqual(card, {
      kind: "Card",
      key: "c",
      text: "x",
      children: [{ kind: "Chip", key: "chip", text: "x", marks: [{ kind: "Ring" }] }],
    });
    assert.notEqual(/** @type {unknown} */ (card["children"]), children);
    assert.ok(deeplyFrozen(bar) && deeplyFrozen(card), "every object and list of the value is frozen");
    assert.throws(() => {
      "use strict";
      /** @type {any} */ (card).text = "y";
    }, TypeError);
  });

  it("takes a child as it is, checking its kind, and refuses one that is not plain JSON", () => {
    // A hand-written child keeps a default its writer wrote out.
    const card = build("Card", { key: "c", text: "x", children: [{ kind: "Box", key: "b", corners: "square" }] });
    assert.deepEqual(card["children"], [{ kind: "Box", key: "b", corners: "square" }]);
    refuses(
      () => build("Card", { key: "c", text: "x", children: ["Box"] }),
      'Card: the "children[0]" field must be of type object. Received type string ("Box")',
    );
    refuses(
      () => build("Card", { key: "c", text: "x", children: [{ kind: "Ring" }] }),
      'Card: the "children[0]" field must be an element. Received an instance of Object',
    );
    refuses(
      () => build("Card", { key: "c", text: "x", children: [{ kind: "Chip", key: "k", text: "x", on: () => 1 }] }),
      'Card: the "children[0].on" field must be plain JSON. Received function on',
    );
    refuses(
      () => build("Card", { key: "c", text: "x", children: [{ kind: "StatBar", key: "s", value: Number.NaN }] }),
      'Card: the "children[0].value" field must be plain JSON. Received NaN',
    );
    /** @type {Record<string, unknown>} */
    const cycle = { kind: "Group", key: "g" };
    cycle["children"] = [cycle];
    refuses(
      () => build("Card", { key: "c", text: "x", children: [cycle] }),
      'Card: the "children[0].children[0]" field must be plain JSON, which never holds itself. ' +
        "Received an instance of Object",
    );
    const proto = JSON.parse('{ "kind": "Chip", "key": "k", "text": "x", "__proto__": { "a": 1 } }');
    const kept = build("Card", { key: "c", text: "x", children: [proto] });
    const copied = /** @type {readonly Record<string, unknown>[]} */ (kept["children"])[0];
    assert.ok(copied !== undefined && Object.hasOwn(copied, "__proto__"), "an own __proto__ stays an own field");
    assert.equal(Object.getPrototypeOf(copied), Object.prototype);
  });

  it("refuses a break of text-or-time and of bar-bounds", () => {
    refuses(() => build("Text", { key: "t" }), 'Text: the argument must hold exactly one of "text" and "time"');
    refuses(
      () => build("Text", { key: "t", text: "x", time: "2026-12-20T14:07:00Z" }),
      'Text: the argument must hold exactly one of "text" and "time"',
    );
    refuses(
      () => build("StatBar", { key: "s", value: 3, total: 2 }),
      'StatBar: the "value" field must not be above "total"',
    );
    refuses(
      () => build("SlotBar", { key: "s", max: 1, slots: [{ key: "a" }, { key: "b" }] }),
      'SlotBar: the "slots" field must hold no more entries than "max"',
    );
  });

  it("copies plain JSON alone, and throws for a name no form has", () => {
    assert.deepEqual(copyFrozen({ a: [1, "x", null, true] }, "v", "T"), { a: [1, "x", null, true] });
    assert.throws(() => copyFrozen([undefined], "v", "T"), { name: "TypeError", message: /"v\[0\]"/ });
    assert.throws(() => copyFrozen(new Array(1), "v", "T"), { name: "TypeError", message: /"v\[0\]"/ });
    assert.throws(() => copyFrozen(new Date(0), "v", "T"), { name: "TypeError", message: /an instance of Date/ });
    assert.throws(() => copyFrozen(10n, "v", "T"), { name: "TypeError" });
    assert.throws(() => copyFrozen(Symbol("s"), "v", "T"), { name: "TypeError" });
    assert.throws(() => copyFrozen(Number.POSITIVE_INFINITY, "v", "T"), { name: "TypeError" });
    assert.throws(() => build("Gauge", {}), { name: "TypeError" });
  });
});
