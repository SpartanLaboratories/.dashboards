// Holds src/elements/rules.js: inOneElement and acrossElements over small documents, one case for each branch of each
// rule, and the edges no document of the contract shows.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readDocument } from "../../../src/elements/reading.js";
import { acrossElements, inOneElement } from "../../../src/elements/rules.js";

/**
 * The rules' problems of a document across its elements, as "rule at place" lines.
 * @param {unknown} document
 * @returns {readonly string[]}
 */
function across(document) {
  return acrossElements(document, readDocument(document).placed).map((problem) => `${problem.rule} at ${problem.at}`);
}

/**
 * A board-elements/1 document whose header holds these elements.
 * @param {readonly unknown[]} header
 * @param {Record<string, unknown>} [fields]  other fields of the top level
 * @returns {Record<string, unknown>}
 */
function board(header, fields = {}) {
  return { schema: "board-elements/1", kind: "work-board", title: "A board", header, ...fields };
}

describe("src/elements/rules.js", () => {
  it("inOneElement: text-or-time at the element, bar-bounds at value and at slots, nothing for other forms", () => {
    const breaks = (/** @type {string} */ kind, /** @type {Record<string, unknown>} */ fields) =>
      inOneElement(kind, fields).map((broken) => `${broken.rule} at "${broken.field}": ${broken.message}`);
    assert.deepEqual(breaks("Text", { key: "t" }), ['text-or-time at "": a Text holds neither text nor time']);
    assert.deepEqual(breaks("Text", { key: "t", text: "x", time: "2026-12-20T14:07:00Z" }), [
      'text-or-time at "": a Text holds both text and time',
    ]);
    assert.deepEqual(breaks("Text", { key: "t", text: "x" }), []);
    assert.deepEqual(breaks("StatBar", { value: 3, total: 2 }), [
      'bar-bounds at "value": a StatBar\'s value, 3, is above its total, 2',
    ]);
    assert.deepEqual(breaks("StatBar", { value: 2, total: 2 }), []);
    assert.deepEqual(breaks("StatBar", { value: "3", total: 2 }), []);
    assert.deepEqual(breaks("SlotBar", { max: 1, slots: [{}, {}] }), [
      'bar-bounds at "slots": a SlotBar holds 2 slots, more than its max, 1',
    ]);
    assert.deepEqual(breaks("SlotBar", { max: 1, slots: [] }), []);
    assert.deepEqual(breaks("SlotBar", { max: 2, slots: [{}, {}] }), []);
    assert.deepEqual(breaks("SlotBar", { max: 1, slots: {} }), []);
    assert.deepEqual(breaks("Box", { text: "x", time: "x" }), []);
    assert.ok(Object.isFrozen(inOneElement("Text", {})));
  });

  it("key-once: a key a second time, and a third, among the elements and the parts, slots and steps", () => {
    assert.deepEqual(
      across(
        board([
          { kind: "Box", key: "a" },
          { kind: "Bar", key: "bar", parts: [{ key: "a", value: 1 }] },
          { kind: "Box", key: "a" },
        ]),
      ),
      ["key-once at /header/1/parts/0/key", "key-once at /header/2/key"],
    );
    assert.deepEqual(
      across(
        board([
          { kind: "SlotBar", key: "s", max: 2, slots: [{ key: "x" }] },
          { kind: "StepBar", key: "t", steps: [{ key: "x" }] },
        ]),
      ),
      ["key-once at /header/1/steps/0/key"],
    );
    assert.deepEqual(across(board([{ kind: "Box", key: 7 }, { kind: "Box", key: 7 }])), []);
  });

  it("key-once: nothing an unknown kind or a field a kind does not take holds is counted", () => {
    assert.deepEqual(
      across(
        board([
          {
            kind: "Gauge",
            key: "g",
            parts: [{ key: "a", value: 1 }],
            slots: [{ key: "a" }],
            steps: [{ key: "a" }],
            children: [{ kind: "Box", key: "a" }],
          },
          {
            kind: "Box",
            key: "box",
            slots: [{ key: "a" }],
            steps: [{ key: "a" }],
            onChildren: [{ kind: "Box", key: "a" }],
          },
          { kind: "Group", key: "group", offChildren: [{ kind: "Box", key: "a" }] },
          { kind: "Box", key: "a" },
        ]),
      ),
      [],
    );
    // The key of an unknown kind is counted.
    assert.deepEqual(across(board([{ kind: "Gauge", key: "a" }, { kind: "Box", key: "a" }])), [
      "key-once at /header/1/key",
    ]);
  });

  it("key-target and target-kind: an action's target, an Arrow's to and a Tracer's to", () => {
    const button = (/** @type {Record<string, unknown>} */ action) => ({ kind: "Button", key: "b", text: "x", action });
    assert.deepEqual(across(board([button({ kind: "showTab", target: "none" })])), [
      "key-target at /header/0/action/target",
    ]);
    assert.deepEqual(across(board([button({ kind: "toggle", target: "b" })])), [
      "target-kind at /header/0/action/target",
    ]);
    assert.deepEqual(
      across(board([button({ kind: "setSwitch", target: "s", on: true }), { kind: "Switch", key: "s", text: "x" }])),
      [],
    );
    assert.deepEqual(across(board([button({ kind: "setSwitch", target: "none", on: true })])), [
      "key-target at /header/0/action/target",
    ]);
    assert.deepEqual(
      across(board([button({ kind: "setSwitch", target: "s", on: true }), { kind: "Box", key: "s" }])),
      ["target-kind at /header/0/action/target"],
    );
    // A target found among a bar's parts is no element.
    assert.deepEqual(
      across(
        board([button({ kind: "toggle", target: "p" }), { kind: "Bar", key: "bar", parts: [{ key: "p", value: 1 }] }]),
      ),
      ["key-target at /header/0/action/target"],
    );
    // An unknown kind is found, and is no Disclosure.
    assert.deepEqual(across(board([button({ kind: "toggle", target: "g" }), { kind: "Gauge", key: "g" }])), [
      "target-kind at /header/0/action/target",
    ]);
    assert.deepEqual(across(board([button({ kind: "select", keys: ["nothing"] })])), []);
    // Of two elements with one key, the first is the one an action names.
    const disclosure = { kind: "Disclosure", key: "d", text: "x" };
    const box = { kind: "Box", key: "d" };
    assert.deepEqual(across(board([button({ kind: "toggle", target: "d" }), disclosure, box])), [
      "key-once at /header/2/key",
    ]);
    assert.deepEqual(across(board([button({ kind: "toggle", target: "d" }), box, disclosure])), [
      "key-once at /header/2/key",
      "target-kind at /header/0/action/target",
    ]);
    const marked = {
      kind: "Box",
      key: "m",
      marks: [
        { kind: "Arrow", to: "p" },
        { kind: "Tracer", to: "p", text: "1" },
        { kind: "Tracer", to: "none", text: "1" },
        { kind: "Arrow", to: "m" },
      ],
    };
    assert.deepEqual(across(board([marked, { kind: "Bar", key: "bar", parts: [{ key: "p", value: 1 }] }])), [
      "key-target at /header/0/marks/0/to",
      "key-target at /header/0/marks/2/to",
    ]);
  });

  it("tabs-together: header, footer, children, offChildren, onChildren and an inspector entry's children", () => {
    const tab = { kind: "Tab", key: "t1", text: "x" };
    const box = { kind: "Box", key: "b1" };
    assert.deepEqual(across(board([tab, box], { footer: [{ kind: "Box", key: "f" }, { ...tab, key: "t2" }] })), [
      "tabs-together at /header/1",
      "tabs-together at /footer/0",
    ]);
    assert.deepEqual(
      across(
        board([
          { kind: "Group", key: "g", children: [{ ...tab, key: "t3" }, { kind: "Box", key: "b2" }] },
          {
            kind: "Switch",
            key: "s",
            text: "x",
            offChildren: [{ ...tab, key: "t4" }, { kind: "Gauge", key: "u" }],
            onChildren: [{ ...tab, key: "t5" }, { kind: "Box", key: "b4" }],
          },
        ], { inspector: [{ subject: "row:a", children: [{ ...tab, key: "t6" }, { kind: "Box", key: "b3" }] }] }),
      ),
      // In the order found: the top level's lists and the inspector first, then each element's own.
      [
        "tabs-together at /inspector/0/children/1",
        "tabs-together at /header/0/children/1",
        "tabs-together at /header/1/offChildren/1",
        "tabs-together at /header/1/onChildren/1",
      ],
    );
    assert.deepEqual(across(board([tab, { ...tab, key: "t2" }, 5, { key: "x" }])), []);
  });

  it("canvas-place: at on a canvas's child, and at and size on no other, a wrap's or a grid's child among them", () => {
    const canvas = { kind: "canvas", width: 9, height: 9 };
    assert.deepEqual(
      across(
        board([
          {
            kind: "Group",
            key: "g",
            place: canvas,
            children: [
              { kind: "Box", key: "a", at: { x: 0, y: 0 }, size: { width: 1, height: 1 } },
              { kind: "Box", key: "b" },
            ],
          },
        ]),
      ),
      ["canvas-place at /header/0/children/1"],
    );
    for (const place of [{ kind: "wrap" }, { kind: "grid", columns: 2 }, undefined]) {
      assert.deepEqual(
        across(board([{ kind: "Group", key: "g", place, children: [{ kind: "Box", key: "a", at: { x: 0, y: 0 } }] }])),
        ["canvas-place at /header/0/children/0/at"],
      );
    }
    assert.deepEqual(across(board([{ kind: "Box", key: "a", size: { width: 1, height: 1 } }])), [
      "canvas-place at /header/0/size",
    ]);
    // A child of a Group placed as the reader does not know may carry both.
    assert.deepEqual(
      across(
        board([
          {
            kind: "Group",
            key: "g",
            place: { kind: "spiral" },
            children: [{ kind: "Box", key: "a", at: { x: 0, y: 0 } }],
          },
        ]),
      ),
      [],
    );
    // A Group's child that is in a Card is no child of a Group.
    assert.deepEqual(
      across(board([{ kind: "Card", key: "c", text: "x", place: canvas, children: [{ kind: "Box", key: "a" }] }])),
      [],
    );
  });

  it("subject-once: a second and a third inspector entry for one subject", () => {
    const entry = { subject: "row:a" };
    assert.deepEqual(across(board([], { inspector: [entry, { subject: "row:b" }, entry, entry, 5] })), [
      "subject-once at /inspector/2/subject",
      "subject-once at /inspector/3/subject",
    ]);
  });

  it("reads an element with a kind and no key for the rules inside it, and gives nothing for no document", () => {
    assert.deepEqual(
      across(board([{ kind: "Group", children: [{ kind: "Tab", key: "t", text: "x" }, { kind: "Box", key: "b" }] }])),
      ["tabs-together at /header/0/children/1"],
    );
    for (const value of [null, 5, "x", []]) {
      assert.deepEqual(acrossElements(value, []), []);
    }
    assert.ok(Object.isFrozen(acrossElements(board([]), [])));
  });
});
