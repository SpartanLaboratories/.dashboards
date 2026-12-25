// Holds src/preview/numbering.js: the ids in document order, the names of links, the inspector's entries, and keys no
// object could hold safely.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readDocument } from "../../../src/elements/reading.js";
import { idOf, isKnownKind, linkTo, numberDocument, subjectHtml } from "../../../src/preview/numbering.js";

/** @import { Tree } from "../../../src/elements/types.js" */

/**
 * The numbering of a document of these fields.
 * @param {Record<string, unknown>} fields
 */
function numbered(fields) {
  const document = /** @type {Tree} */ (
    /** @type {unknown} */ ({ schema: "board-elements/1", kind: "work-board", title: "T", ...fields })
  );
  return numberDocument(document, readDocument(document).placed);
}

describe("src/preview/numbering.js", () => {
  it("numbers elements, parts, slots and steps in document order", () => {
    const { ids } = numbered({
      header: [
        {
          kind: "Card",
          key: "card",
          text: "x",
          children: [{ kind: "Bar", key: "bar", parts: [{ key: "p1", value: 1 }, { key: "p2", value: 2 }] }],
        },
        { kind: "SlotBar", key: "slots", max: 2, slots: [{ key: "s1" }] },
      ],
      tabs: [
        { kind: "Tab", key: "tab", text: "x", children: [{ kind: "StepBar", key: "steps", steps: [{ key: "t1" }] }] },
      ],
      inspector: [{ subject: "a", children: [{ kind: "Box", key: "in-entry" }] }],
      legends: [{ kind: "Legend", key: "legend" }],
      footer: [{ kind: "Line", key: "line", points: [{ x: 0, y: 0 }, { x: 1, y: 1 }] }],
    });
    const keys = ["card", "bar", "p1", "p2", "slots", "s1", "tab", "steps", "t1", "in-entry", "legend", "line"];
    assert.deepEqual([...ids], keys.map((key, index) => [key, `e${index + 1}`]));
  });

  it("names each by its text, shortened, or by its kind and its key", () => {
    const { names } = numbered({
      header: [
        { kind: "Chip", key: "named", text: ` a  ${"x".repeat(80)}` },
        { kind: "Chip", key: "blank", text: " \n " },
        { kind: "Box", key: "box", text: "a field a Box does not take" },
        { kind: "Bar", key: "bar", parts: [{ key: "p", value: 1 }, { key: "p-named", value: 1, text: "left" }] },
        { kind: "SlotBar", key: "slots", max: 1, slots: [{ key: "s", text: " " }] },
        { kind: "StepBar", key: "steps", steps: [{ key: "t" }] },
        { kind: "Chip", key: "k".repeat(100), text: "" },
      ],
    });
    assert.deepEqual([...names.values()], [
      `a ${"x".repeat(57)}…`,
      "Chip blank",
      "Box box",
      "Bar bar",
      "part p",
      "left",
      "SlotBar slots",
      "slot s",
      "StepBar steps",
      "step t",
      `Chip ${"k".repeat(54)}…`,
    ]);
  });

  it("numbers an element of an unknown kind and nothing inside it", () => {
    const numbering = numbered({
      header: [
        {
          kind: "Gauge",
          key: "gauge",
          text: "not read",
          parts: [{ key: "in", value: 1 }],
          children: [{ kind: "Box", key: "box" }],
        },
        { kind: "Box", key: "after" },
      ],
    });
    assert.deepEqual([...numbering.ids], [["gauge", "e1"], ["after", "e2"]]);
    assert.equal(numbering.names.get("gauge"), "Gauge gauge");
  });

  it("takes keys and subjects named __proto__ and constructor", () => {
    const numbering = numbered({
      header: [{ kind: "Chip", key: "__proto__", text: "one" }, { kind: "Chip", key: "constructor", text: "two" }],
      inspector: [{ subject: "__proto__" }],
    });
    assert.equal(idOf(numbering, "__proto__"), "e1");
    assert.equal(idOf(numbering, "constructor"), "e2");
    assert.equal(linkTo(numbering, "constructor"), '<a href="#e2"><bdi>two</bdi></a>');
    assert.equal(subjectHtml(numbering, "__proto__"), '<a href="#i1"><bdi>__proto__</bdi></a>');
    assert.equal(subjectHtml(numbering, "constructor"), "<bdi>constructor</bdi>");
  });

  it("links a subject to its entry where the inspector has one, and escapes a name", () => {
    const numbering = numbered({
      header: [{ kind: "Chip", key: "chip", text: "a<b" }],
      inspector: [{ subject: "first" }, { subject: "a&b" }],
    });
    assert.deepEqual([...numbering.entries], [["first", "i1"], ["a&b", "i2"]]);
    assert.equal(subjectHtml(numbering, "a&b"), '<a href="#i2"><bdi>a&amp;b</bdi></a>');
    assert.equal(subjectHtml(numbering, "none"), "<bdi>none</bdi>");
    assert.equal(linkTo(numbering, "chip"), '<a href="#e1"><bdi>a&lt;b</bdi></a>');
  });

  it("knows the kinds of element alone", () => {
    assert.equal(isKnownKind("Card"), true);
    for (const kind of ["Gauge", "Arrow", "select", "part", "boardElements", "constructor", "__proto__", ""]) {
      assert.equal(isKnownKind(kind), false, kind);
    }
  });
});
