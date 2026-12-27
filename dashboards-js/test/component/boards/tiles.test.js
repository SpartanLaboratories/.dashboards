// Holds src/boards/tiles.js: a Tile with its caption and what else it holds, and its bar with the bar's Legend.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { sharesOf, tileOf } from "../../../src/boards/tiles.js";
import { Text } from "../../../src/elements/elements.js";
import { Tracer } from "../../../src/elements/marks.js";
import { at, keys, wordsOf } from "./trees.js";

/** @param {string} key */
const text = (key) => Text({ key, text: key });

describe("src/boards/tiles.js", () => {
  it("makes a Tile with its figure, its caption and what else it holds", () => {
    assert.deepEqual(tileOf("x", "X", "3 h", "of all"), {
      kind: "Tile",
      key: "tile/x",
      text: "X",
      figure: "3 h",
      children: [{ kind: "Text", key: "tile/x/note", text: "of all", role: "caption" }],
    });
    assert.deepEqual(keys(tileOf("x", "X", "3", text("note"), [undefined, text("more")])), ["note", "more"]);
    assert.deepEqual(keys(tileOf("x", "X", "3", undefined, [text("more")])), ["more"]);
    const mark = Tracer({ to: "k", text: "Plan" });
    assert.deepEqual(tileOf("x", "X", "3", undefined, [], [mark]).marks, [mark]);
  });

  it("makes a bar and its Legend of the shares over 0", () => {
    const [bar, legend, ...others] = sharesOf("x", [
      { name: "a", value: 2, text: "… a", tone: "neutral", planned: true },
      { name: "b", value: 0, text: "b", tone: "good" },
    ]);
    assert.deepEqual(others, []);
    assert.deepEqual(bar, {
      kind: "ShareBar",
      key: "tile/x/bar",
      parts: [{ key: "tile/x/bar/a", value: 2, text: "… a" }],
    });
    assert.equal(legend?.key, "tile/x/legend");
    assert.deepEqual(keys(legend), ["tile/x/legend/a"]);
    assert.equal(wordsOf(at("tile/x/legend/a", legend)), "… a");
    assert.deepEqual(at("tile/x/legend/a/sample", legend), {
      kind: "Box",
      key: "tile/x/legend/a/sample",
      state: "planned",
    });
  });

  it("makes nothing where every share is 0", () => {
    assert.deepEqual(sharesOf("x", [{ name: "a", value: 0, text: "a", tone: "good" }]), []);
  });
});
