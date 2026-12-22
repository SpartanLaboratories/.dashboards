// Holds src/elements/reading.js: for each form a document holds, what a reader refuses, by keyword and place, and what
// it reads as newer or as a default; and the elements it reads, with their places and parents, in the order of keys.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readDocument } from "../../../src/elements/reading.js";

/**
 * The problems of a document as "keyword at place" lines.
 * @param {unknown} document
 * @returns {readonly string[]}
 */
function problemsOf(document) {
  return readDocument(document).problems.map((problem) => `${problem.keyword} at ${problem.at}`);
}

/**
 * A board-elements/1 document with these fields beside its schema, kind and title.
 * @param {Record<string, unknown>} fields
 * @returns {Record<string, unknown>}
 */
function board(fields) {
  return { schema: "board-elements/1", kind: "work-board", title: "A board", ...fields };
}

/**
 * A document whose header holds one element.
 * @param {Record<string, unknown>} element
 * @returns {Record<string, unknown>}
 */
function inHeader(element) {
  return board({ header: [element] });
}

describe("src/elements/reading.js", () => {
  it("reads the document: an object, with its schema, its kind and its title", () => {
    for (const value of [null, 5, "x", true, []]) {
      assert.deepEqual(problemsOf(value), ["type at "]);
    }
    assert.deepEqual(problemsOf({ kind: "work-board", title: "x" }), ["required at "]);
    assert.deepEqual(problemsOf({ schema: "board-elements/1", title: "x" }), ["required at "]);
    assert.deepEqual(problemsOf({ schema: "board-elements/1", kind: "work-board" }), ["required at "]);
    assert.deepEqual(problemsOf(board({ title: 5 })), ["type at /title"]);
    // A board kind it does not know is any string; a kind that is no string is no name.
    assert.deepEqual(problemsOf(board({ kind: "gallery-board" })), []);
    assert.deepEqual(problemsOf(board({ kind: 5 })), ["enum at /kind"]);
    assert.deepEqual(problemsOf(board({ extra: { anything: [1] } })), []);
  });

  it("refuses a document of another schema or another major at /schema alone, and reads nothing below it", () => {
    for (const schema of ["board-elements/2", "board-index/1", 5]) {
      const read = readDocument({ schema, kind: 5, header: [{ kind: 7 }] });
      assert.deepEqual(read.problems.map((problem) => `${problem.keyword} at ${problem.at}`), ["const at /schema"]);
      assert.deepEqual(read.placed, []);
    }
  });

  it("refuses a list of elements that is no array, and an entry that is no object or has no string kind", () => {
    for (const list of ["header", "footer"]) {
      assert.deepEqual(problemsOf(board({ [list]: {} })), [`type at /${list}`]);
    }
    assert.deepEqual(problemsOf(inHeader({ kind: "Group", key: "g", children: "x" })), ["type at /header/0/children"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "Switch", key: "s", text: "x", onChildren: 5 })), [
      "type at /header/0/onChildren",
    ]);
    assert.deepEqual(problemsOf(board({ header: [5, null, []] })), [
      "type at /header/0",
      "type at /header/1",
      "type at /header/2",
    ]);
    assert.deepEqual(problemsOf(board({ header: [{ key: "a" }, { kind: 5, key: "b" }] })), [
      "discriminator at /header/0",
      "discriminator at /header/1",
    ]);
  });

  it("refuses each required field an element of a known kind lacks, at the element, one problem for each", () => {
    assert.deepEqual(problemsOf(inHeader({ kind: "DualStatePill" })), [
      "required at /header/0",
      "required at /header/0",
      "required at /header/0",
    ]);
  });

  it("reads a field a kind does not take, and the at and size of a child of a Group placed as it does not know", () => {
    assert.deepEqual(problemsOf(inHeader({ kind: "Box", key: "b", glow: { level: "x" }, children: 5 })), []);
    const group = {
      kind: "Group",
      key: "g",
      place: { kind: "spiral", turns: 3 },
      children: [{ kind: "Box", key: "b", at: "x", size: 5 }],
    };
    assert.deepEqual(problemsOf(inHeader(group)), []);
    assert.deepEqual(problemsOf(inHeader({ ...group, place: { kind: "canvas", width: 4, height: 4 } })), [
      "type at /header/0/children/0/at",
      "type at /header/0/children/0/size",
    ]);
    // An element other than a Group that carries a place it does not know places nothing: its child's at is read.
    assert.deepEqual(problemsOf(inHeader({ ...group, kind: "Card", text: "x" })), [
      "type at /header/0/children/0/at",
      "type at /header/0/children/0/size",
    ]);
  });

  it("reads an element of a kind it does not know for its kind and its key alone", () => {
    const gauge = { kind: "Gauge", key: "gauge", text: 5, children: [{ kind: 7 }], parts: "x" };
    const read = readDocument(inHeader(gauge));
    assert.deepEqual(read.problems, []);
    assert.deepEqual(
      read.placed.map((placed) => placed.at),
      ["/header/0"],
    );
    // The five documents of an unknown kind: no key, a key that is no string or holds white space, and in tabs or
    // legends.
    assert.deepEqual(problemsOf(inHeader({ kind: "Gauge" })), ["discriminator at /header/0"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "Gauge", key: 7 })), ["discriminator at /header/0"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "Gauge", key: "header gauge" })), ["discriminator at /header/0"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "Gauge", key: "" })), ["discriminator at /header/0"]);
    assert.deepEqual(problemsOf(board({ tabs: [{ kind: "Gauge", key: "tab-gauge", text: "Gauge" }] })), [
      "const at /tabs/0/kind",
    ]);
    assert.deepEqual(problemsOf(board({ legends: [{ kind: "Gauge", key: "legend-gauge", text: "Gauge" }] })), [
      "const at /legends/0/kind",
    ]);
    // The name of a mark, a placement or a form that carries no kind is no kind of element the reader knows.
    const named = readDocument(
      board({
        header: [
          { kind: "Arrow", key: "arrow" },
          { kind: "grid", key: "grid" },
          { kind: "point", key: "point" },
        ],
      }),
    );
    assert.deepEqual(named.problems, []);
    assert.deepEqual(
      named.placed.map((placed) => placed.at),
      ["/header/0", "/header/1", "/header/2"],
    );
  });

  it("reads the default for a named value that is a string outside its set, and refuses one that is no string", () => {
    assert.deepEqual(problemsOf(inHeader({ kind: "Box", key: "b", tone: "sunset", corners: "bevelled" })), []);
    assert.deepEqual(problemsOf(inHeader({ kind: "Box", key: "b", tone: 5 })), ["enum at /header/0/tone"]);
    for (const [field, value] of [
      ["state", true],
      ["corners", null],
    ]) {
      assert.deepEqual(problemsOf(inHeader({ kind: "Box", key: "b", [String(field)]: value })), [
        `enum at /header/0/${field}`,
      ]);
    }
    assert.deepEqual(problemsOf(inHeader({ kind: "StepBar", key: "s", steps: [{ key: "a", status: 1 }] })), [
      "enum at /header/0/steps/0/status",
    ]);
  });

  it("holds the top level's tabs to Tabs and its legends to Legends, reading another kind as that kind", () => {
    assert.deepEqual(problemsOf(board({ tabs: {} })), ["type at /tabs"]);
    assert.deepEqual(problemsOf(board({ tabs: [{ kind: 5, key: "t", text: "x" }] })), ["const at /tabs/0/kind"]);
    assert.deepEqual(problemsOf(board({ tabs: [{ key: "t", text: "x" }] })), ["required at /tabs/0"]);
    const read = readDocument(
      board({ tabs: [{ kind: "Card", key: "c", text: 5 }], legends: [{ kind: "Tab", key: "t" }] }),
    );
    assert.deepEqual(
      read.problems.map((problem) => `${problem.keyword} at ${problem.at}`),
      ["const at /tabs/0/kind", "type at /tabs/0/text", "const at /legends/0/kind", "required at /legends/0"],
    );
    assert.deepEqual(
      read.placed.map((placed) => placed.at),
      ["/tabs/0", "/legends/0"],
    );
  });

  it("holds an inspector entry to an object with a subject that is a selection key", () => {
    assert.deepEqual(problemsOf(board({ inspector: [5] })), ["type at /inspector/0"]);
    assert.deepEqual(problemsOf(board({ inspector: [{ text: "x" }] })), ["required at /inspector/0"]);
    assert.deepEqual(problemsOf(board({ inspector: [{ subject: 5 }] })), ["type at /inspector/0/subject"]);
    assert.deepEqual(problemsOf(board({ inspector: [{ subject: " \t" }] })), ["pattern at /inspector/0/subject"]);
    assert.deepEqual(problemsOf(board({ inspector: [{ subject: "row:a", children: [{ kind: "Chip", key: "c" }] }] })), [
      "required at /inspector/0/children/0",
    ]);
  });

  it("holds marks to objects with a string kind, and reads a mark of a kind it does not know as none", () => {
    assert.deepEqual(problemsOf(inHeader({ kind: "Box", key: "b", marks: [undefined] })), [
      "type at /header/0/marks/0",
    ]);
    const box = { kind: "Box", key: "b" };
    assert.deepEqual(problemsOf(inHeader({ ...box, marks: {} })), ["type at /header/0/marks"]);
    assert.deepEqual(problemsOf(inHeader({ ...box, marks: [5] })), ["type at /header/0/marks/0"]);
    assert.deepEqual(problemsOf(inHeader({ ...box, marks: [{ tone: "good" }] })), [
      "discriminator at /header/0/marks/0",
    ]);
    assert.deepEqual(problemsOf(inHeader({ ...box, marks: [{ kind: "Arrow" }] })), ["required at /header/0/marks/0"]);
    assert.deepEqual(problemsOf(inHeader({ ...box, marks: [{ kind: "Tracer", to: "b", text: 5 }] })), [
      "type at /header/0/marks/0/text",
    ]);
    assert.deepEqual(problemsOf(inHeader({ ...box, marks: [{ kind: "Halo", to: 5 }, { kind: "Ring", glow: 1 }] })), []);
  });

  it("holds an action to an object with a string kind, by its fields, and reads one it does not know as none", () => {
    const button = { kind: "Button", key: "b", text: "x" };
    assert.deepEqual(problemsOf(inHeader({ ...button, action: 5 })), ["type at /header/0/action"]);
    assert.deepEqual(problemsOf(inHeader({ ...button, action: {} })), ["discriminator at /header/0/action"]);
    assert.deepEqual(problemsOf(inHeader({ ...button, action: { kind: "share", to: 5 } })), []);
    assert.deepEqual(problemsOf(inHeader({ ...button, action: { kind: "select", keys: [] } })), [
      "minItems at /header/0/action/keys",
    ]);
    const long = `example-owner/repo/${"a".repeat(150)}.json`;
    assert.deepEqual(problemsOf(inHeader({ ...button, action: { kind: "openBoard", board: long } })), [
      "maxLength at /header/0/action/board",
    ]);
    assert.deepEqual(problemsOf(inHeader({ ...button, action: { kind: "openBoard", board: "con.json" } })), [
      "pattern at /header/0/action/board",
    ]);
    assert.deepEqual(problemsOf(inHeader({ ...button, action: { kind: "openLink", href: "ftp://x" } })), [
      "pattern at /header/0/action/href",
    ]);
    assert.deepEqual(problemsOf(inHeader({ ...button, action: { kind: "openFile", path: "../x" } })), [
      "pattern at /header/0/action/path",
    ]);
  });

  it("holds a place to an object with a string kind, a grid and a canvas by their whole numbers", () => {
    const group = { kind: "Group", key: "g" };
    assert.deepEqual(problemsOf(inHeader({ ...group, place: "grid" })), ["type at /header/0/place"]);
    assert.deepEqual(problemsOf(inHeader({ ...group, place: { columns: 2 } })), ["discriminator at /header/0/place"]);
    assert.deepEqual(problemsOf(inHeader({ ...group, place: { kind: "grid", columns: 0 } })), [
      "minimum at /header/0/place/columns",
    ]);
    assert.deepEqual(problemsOf(inHeader({ ...group, place: { kind: "canvas", width: 2 } })), [
      "required at /header/0/place",
    ]);
  });

  it("holds parts, slots and steps to arrays of objects, by their keys and values", () => {
    assert.deepEqual(problemsOf(inHeader({ kind: "Bar", key: "b", parts: {} })), ["type at /header/0/parts"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "Bar", key: "b", parts: [] })), ["minItems at /header/0/parts"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "StepBar", key: "s", steps: [] })), ["minItems at /header/0/steps"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "SlotBar", key: "s", max: 1, slots: [] })), []);
    assert.deepEqual(problemsOf(inHeader({ kind: "SlotBar", key: "s", max: 1, slots: [5] })), [
      "type at /header/0/slots/0",
    ]);
    assert.deepEqual(problemsOf(inHeader({ kind: "Bar", key: "b", parts: [{ key: "a b", value: 1 }] })), [
      "pattern at /header/0/parts/0/key",
    ]);
    const sunset = { kind: "Bar", key: "b", parts: [{ key: "p", value: 1, tone: "sunset" }] };
    assert.deepEqual(problemsOf(inHeader(sunset)), []);
  });

  it("refuses a whole number that is not one by type, below its minimum by minimum, and both for -1.5", () => {
    assert.deepEqual(problemsOf(inHeader({ kind: "StatBar", key: "s", value: "1", total: 1 })), [
      "type at /header/0/value",
    ]);
    assert.deepEqual(problemsOf(inHeader({ kind: "StatBar", key: "s", value: 0.5, total: 1 })), [
      "type at /header/0/value",
    ]);
    assert.deepEqual(problemsOf(inHeader({ kind: "StatBar", key: "s", value: -1, total: 1 })), [
      "minimum at /header/0/value",
    ]);
    assert.deepEqual(problemsOf(inHeader({ kind: "StatBar", key: "s", value: -1.5, total: 1 })), [
      "type at /header/0/value",
      "minimum at /header/0/value",
    ]);
  });

  it("holds a time to a stamp by its pattern, and a key, a selection key, an address and a path to theirs", () => {
    for (const time of ["2026-02-30T14:07:00Z", "1900-02-29T00:00:00Z", "2026-12-20T24:00:00Z"]) {
      assert.deepEqual(problemsOf(board({ footer: [{ kind: "Text", key: "t", time }] })), [
        "pattern at /footer/0/time",
      ]);
    }
    assert.deepEqual(problemsOf(board({ footer: [{ kind: "Text", key: "t", time: 5 }] })), ["type at /footer/0/time"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "Box", key: "a b" })), ["pattern at /header/0/key"]);
    assert.deepEqual(problemsOf(inHeader({ kind: "Box", key: "b", subject: "" })), ["pattern at /header/0/subject"]);
  });

  it("reads the elements in the order of keys, each before what it holds, with its parent, own fields alone", () => {
    const inner = { kind: "Chip", key: "inner", text: "x" };
    const group = { kind: "Group", key: "group", children: [inner] };
    const switched = {
      kind: "Switch",
      key: "switch",
      text: "x",
      onChildren: [{ kind: "Label", key: "on", text: "x" }],
      offChildren: [{ kind: "Label", key: "off", text: "x" }],
    };
    const document = {
      footer: [{ kind: "Text", key: "foot", text: "x" }],
      legends: [{ kind: "Legend", key: "legend" }],
      inspector: [{ subject: "row:a", children: [{ kind: "Chip", key: "inspected", text: "x" }] }],
      tabs: [{ kind: "Tab", key: "tab", text: "x", children: [switched] }],
      header: [group, { kind: "Box", key: "box" }],
      title: "A board",
      kind: "work-board",
      schema: "board-elements/1",
    };
    const read = readDocument(document);
    assert.deepEqual(read.problems, []);
    assert.deepEqual(
      read.placed.map((placed) => [placed.element["key"], placed.at, placed.parent?.["key"]]),
      [
        ["group", "/header/0", undefined],
        ["inner", "/header/0/children/0", "group"],
        ["box", "/header/1", undefined],
        ["tab", "/tabs/0", undefined],
        ["switch", "/tabs/0/children/0", "tab"],
        ["off", "/tabs/0/children/0/offChildren/0", "switch"],
        ["on", "/tabs/0/children/0/onChildren/0", "switch"],
        ["inspected", "/inspector/0/children/0", undefined],
        ["legend", "/legends/0", undefined],
        ["foot", "/footer/0", undefined],
      ],
    );
    assert.equal(read.placed[1]?.element, inner);
    assert.ok(Object.isFrozen(read) && Object.isFrozen(read.placed) && Object.isFrozen(read.problems));
    // A field an object inherits is not its own: it is not read.
    const inherited = Object.assign(Object.create({ header: [{ kind: 5 }] }), board({}));
    assert.deepEqual(problemsOf(inherited), []);
  });
});
