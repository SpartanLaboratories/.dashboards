// Holds that src/boards/tiles.js is pure: each of its functions gives what it should for the same arguments, frozen at
// every depth, with a call for others between.
import { describe, it } from "node:test";
import { sharesOf, tileOf } from "../../../src/boards/tiles.js";
import { assertSteady, frozen } from "./support.js";

const SHARES = /** @type {readonly import("../../../src/boards/tiles.js").Share[]} */ (
  frozen([{ name: "a", value: 2, text: "a", tone: "good" }, { name: "b", value: 0, text: "b", tone: "good" }])
);

describe("src/boards/tiles.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      tileOf: {
        call: () => tileOf("x", "X", "3", "of all"),
        expected: {
          kind: "Tile",
          key: "tile/x",
          text: "X",
          figure: "3",
          children: [{ kind: "Text", key: "tile/x/note", text: "of all", role: "caption" }],
        },
        other: () => tileOf("x", "X", "4", "of all"),
      },
      sharesOf: {
        call: () => sharesOf("x", SHARES),
        expected: [
          { kind: "ShareBar", key: "tile/x/bar", parts: [{ key: "tile/x/bar/a", value: 2, text: "a", tone: "good" }] },
          {
            kind: "Legend",
            key: "tile/x/legend",
            children: [
              {
                kind: "Group",
                key: "tile/x/legend/a",
                place: { kind: "wrap" },
                children: [
                  { kind: "Box", key: "tile/x/legend/a/sample", tone: "good" },
                  { kind: "Text", key: "tile/x/legend/a/words", text: "a", role: "label" },
                ],
              },
            ],
          },
        ],
        other: () => sharesOf("x", []),
      },
    });
  });
});
