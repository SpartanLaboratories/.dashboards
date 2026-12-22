// Holds src/elements/elements.js: each of the 31 constructors writes its kind, refuses each required field missing and
// a field of another kind, and checks the fields of its own kind.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import * as Elements from "../../../src/elements/elements.js";
import { ELEMENT_KINDS } from "../../../src/elements/names.js";

/** @typedef {(fields?: unknown) => Record<string, unknown>} Constructor */

// The constructors with no static type on their argument, for the cases that pass what the type check refuses.
const Loose = /** @type {Readonly<Record<keyof typeof Elements, Constructor>>} */ (/** @type {unknown} */ (Elements));

/**
 * The constructor of a kind.
 * @param {string} kind
 * @returns {Constructor}
 */
function constructorOf(kind) {
  const found = /** @type {Record<string, unknown>} */ (Elements)[kind];
  assert.equal(typeof found, "function", `elements.js exports ${kind}`);
  return /** @type {Constructor} */ (found);
}

// Each kind with the fewest fields it takes: its key and its required fields.
/** @type {Readonly<Record<string, Record<string, unknown>>>} */
const MINIMAL = {
  Box: { key: "k" },
  Text: { key: "k", text: "x" },
  Image: { key: "k", text: "x" },
  Line: { key: "k" },
  Group: { key: "k" },
  Panel: { key: "k" },
  Card: { key: "k", text: "x" },
  TextBoard: { key: "k", text: "x" },
  Cell: { key: "k" },
  Row: { key: "k", text: "x" },
  Orbit: { key: "k" },
  Tab: { key: "k", text: "x" },
  Disclosure: { key: "k", text: "x" },
  Tile: { key: "k", text: "x", figure: "12" },
  CodeBlock: { key: "k", text: "x" },
  Label: { key: "k", text: "x" },
  Pill: { key: "k", text: "x" },
  Chip: { key: "k", text: "x" },
  Badge: { key: "k", text: "x" },
  Tag: { key: "k", text: "x" },
  CodeLabel: { key: "k", text: "x" },
  DualStatePill: { key: "k", first: { text: "a" }, second: { text: "b" } },
  Bar: { key: "k", parts: [{ key: "p", value: 1 }] },
  ShareBar: { key: "k", parts: [{ key: "p", value: 1 }] },
  SlotBar: { key: "k", max: 1 },
  StatBar: { key: "k", value: 0, total: 1 },
  StepBar: { key: "k", steps: [{ key: "s" }] },
  Timeline: { key: "k", parts: [{ key: "p", value: 60 }] },
  Legend: { key: "k" },
  Switch: { key: "k", text: "x" },
  Button: { key: "k", text: "x" },
};

/**
 * Asserts that a call throws a TypeError whose message begins with the constructor and names the field.
 * @param {() => unknown} call
 * @param {string} kind
 * @param {string} field
 */
function refusesField(call, kind, field) {
  assert.throws(call, (error) => {
    assert.ok(error instanceof TypeError);
    assert.ok(error.message.startsWith(`${kind}: `), `${error.message} begins with ${kind}`);
    assert.ok(error.message.includes(`"${field}"`), `${error.message} names ${field}`);
    return true;
  });
}

describe("src/elements/elements.js", () => {
  it("exports one constructor for each of the 31 kinds of element, named as its kind", () => {
    assert.deepEqual(Object.keys(Elements).toSorted(), [...ELEMENT_KINDS].toSorted());
    for (const kind of ELEMENT_KINDS) {
      assert.equal(constructorOf(kind).name, kind);
    }
  });

  it("writes each kind's minimal value, kind first, frozen", () => {
    for (const kind of ELEMENT_KINDS) {
      const fields = MINIMAL[kind];
      assert.ok(fields !== undefined, `the table holds ${kind}`);
      const value = constructorOf(kind)(fields);
      assert.deepEqual(value, { kind, ...fields }, `${kind} writes its kind and its fields`);
      assert.deepEqual(Object.keys(value).slice(0, 2), ["kind", "key"]);
      assert.ok(Object.isFrozen(value));
    }
  });

  it("refuses each required field missing, and a field another kind takes, naming constructor and field", () => {
    for (const kind of ELEMENT_KINDS) {
      const fields = MINIMAL[kind] ?? {};
      for (const field of Object.keys(fields)) {
        const { [field]: _, ...rest } = fields;
        refusesField(() => constructorOf(kind)(rest), kind, field);
      }
      const other = kind === "Group" ? "figure" : "place";
      refusesField(() => constructorOf(kind)({ ...fields, [other]: "x" }), kind, other);
    }
  });

  it("holds a Text to exactly one of text and time, and its time to a stamp that names an instant", () => {
    assert.deepEqual(Elements.Text({ key: "t", time: "2026-12-20T14:07:00Z" }), {
      kind: "Text",
      key: "t",
      time: "2026-12-20T14:07:00Z",
    });
    assert.throws(() => Elements.Text({ key: "t" }), /exactly one of "text" and "time"/);
    assert.throws(
      () => Elements.Text({ key: "t", text: "x", time: "2026-12-20T14:07:00Z" }),
      /exactly one of "text" and "time"/,
    );
    refusesField(() => Loose.Text({ key: "t", time: "2026-12-20T14:07:00.000Z" }), "Text", "time");
    refusesField(() => Loose.Text({ key: "t", time: "2026-12-20T24:00:00Z" }), "Text", "time");
  });

  it("holds a Line's points to two or more, copied", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 4, y: 2 },
    ];
    const line = Elements.Line({ key: "l", points, heads: "end", curved: true });
    points.push({ x: 9, y: 9 });
    assert.deepEqual(line, {
      kind: "Line",
      key: "l",
      points: [
        { x: 0, y: 0 },
        { x: 4, y: 2 },
      ],
      heads: "end",
      curved: true,
    });
    refusesField(() => Loose.Line({ key: "l", points: [{ x: 0, y: 0 }] }), "Line", "points");
    refusesField(() => Loose.Line({ key: "l", points: [{ x: -1, y: 0 }, { x: 0, y: 0 }] }), "Line", "points[0].x");
  });

  it("holds a Group's place, children, background and scroll", () => {
    const group = Elements.Group({
      key: "g",
      place: { kind: "canvas", width: 10, height: 10 },
      children: [{ kind: "Box", key: "b", at: { x: 1, y: 1 } }],
      background: true,
      scroll: true,
    });
    assert.deepEqual(Object.keys(group), ["kind", "key", "place", "children", "background", "scroll"]);
    refusesField(() => Loose.Group({ key: "g", place: { kind: "spiral" } }), "Group", "place");
    refusesField(() => Loose.Group({ key: "g", children: [{ kind: "Ring" }] }), "Group", "children[0]");
    refusesField(() => Loose.Group({ key: "g", background: "yes" }), "Group", "background");
  });

  it("holds a Disclosure's open, a Switch's on and its two lists, and a Tile's figure", () => {
    assert.equal(Elements.Disclosure({ key: "d", text: "x", open: true })["open"], true);
    refusesField(() => Loose.Disclosure({ key: "d", text: "x", open: 1 }), "Disclosure", "open");
    const sw = Elements.Switch({
      key: "s",
      text: "x",
      on: true,
      offChildren: [{ kind: "Label", key: "a", text: "off" }],
      onChildren: [{ kind: "Label", key: "b", text: "on" }],
    });
    assert.deepEqual(Object.keys(sw), ["kind", "key", "text", "on", "offChildren", "onChildren"]);
    refusesField(() => Loose.Switch({ key: "s", text: "x", onChildren: {} }), "Switch", "onChildren");
    refusesField(() => Loose.Tile({ key: "t", text: "x", figure: 12 }), "Tile", "figure");
  });

  it("holds the parts of a Bar, a ShareBar and a Timeline: one at least, each with its key and a whole value", () => {
    for (const kind of ["Bar", "ShareBar", "Timeline"]) {
      const make = constructorOf(kind);
      refusesField(() => make({ key: "k", parts: [] }), kind, "parts");
      refusesField(() => make({ key: "k", parts: [{ value: 1 }] }), kind, "parts[0].key");
      refusesField(() => make({ key: "k", parts: [{ key: "a b", value: 1 }] }), kind, "parts[0].key");
      refusesField(() => make({ key: "k", parts: [{ key: "p", value: 1.5 }] }), kind, "parts[0].value");
      refusesField(() => make({ key: "k", parts: [{ key: "p", value: 1, colour: "red" }] }), kind, "parts[0].colour");
    }
  });

  it("holds a SlotBar's max and slots, a StatBar's value and total, and a StepBar's steps", () => {
    assert.deepEqual(Elements.SlotBar({ key: "s", max: 2, slots: [] }), {
      kind: "SlotBar",
      key: "s",
      max: 2,
      slots: [],
    });
    refusesField(() => Loose.SlotBar({ key: "s", max: 0 }), "SlotBar", "max");
    assert.throws(() => Elements.SlotBar({ key: "s", max: 1, slots: [{ key: "a" }, { key: "b" }] }), /"slots"/);
    assert.deepEqual(Elements.StatBar({ key: "s", value: 2, total: 2 }), {
      kind: "StatBar",
      key: "s",
      value: 2,
      total: 2,
    });
    assert.throws(() => Elements.StatBar({ key: "s", value: 3, total: 2 }), /must not be above "total"/);
    refusesField(() => Loose.StatBar({ key: "s", value: -1, total: 2 }), "StatBar", "value");
    refusesField(() => Loose.StepBar({ key: "s", steps: [] }), "StepBar", "steps");
    refusesField(
      () => Loose.StepBar({ key: "s", steps: [{ key: "a", status: "late" }] }),
      "StepBar",
      "steps[0].status",
    );
    assert.deepEqual(Elements.StepBar({ key: "s", steps: [{ key: "a", text: "Plan", status: "current" }] }), {
      kind: "StepBar",
      key: "s",
      steps: [{ key: "a", text: "Plan", status: "current" }],
    });
  });

  it("holds a DualStatePill's two sides", () => {
    refusesField(() => Loose.DualStatePill({ key: "d", first: { text: "a" } }), "DualStatePill", "second");
    refusesField(
      () => Loose.DualStatePill({ key: "d", first: { glyph: "*" }, second: { text: "b" } }),
      "DualStatePill",
      "first.text",
    );
  });

  it("holds the shared at and size", () => {
    assert.deepEqual(Elements.Box({ key: "b", at: { x: 0, y: 2 }, size: { width: 3, height: 4 } }), {
      kind: "Box",
      key: "b",
      at: { x: 0, y: 2 },
      size: { width: 3, height: 4 },
    });
    refusesField(() => Loose.Box({ key: "b", at: { x: 0 } }), "Box", "at.y");
    refusesField(() => Loose.Box({ key: "b", size: { width: 0, height: 4 } }), "Box", "size.width");
  });
});
