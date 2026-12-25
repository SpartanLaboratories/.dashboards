// Holds src/preview/page-script.js to what the page asks of it, which carries the function's own source text: the
// module holds the function and nothing beside it but comments, the text begins no comment and no script tag of HTML,
// from that text alone a connector and an Orbit get their places, and the page that carries it draws its connector.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import vm from "node:vm";
import { previewPage } from "../../../src/preview/page.js";
import { pageScript } from "../../../src/preview/page-script.js";
import { standIn } from "./support.js";

/** @import { Tree } from "../../../src/elements/types.js" */
/** @import { Box } from "../../../src/preview/page-script.js" */

const { edges, connector } = pageScript();

const MODULE = new URL("../../../src/preview/page-script.js", import.meta.url);

// The comments a module opens with: white space, comments to the end of a line and comments between /* and */.
//language=RegExp
const OPENING = /^(?:\s|\/\/[^\n]*\n|\/\*[\s\S]*?\*\/)*/u;

describe("src/preview/page-script.js", () => {
  it("holds the function alone, its comments and typedefs aside", () => {
    assert.equal(readFileSync(MODULE, "utf8").replace(OPENING, ""), `export ${pageScript}\n`);
  });

  it("holds no text that HTML reads inside a script", () => {
    // What would begin a comment or a script tag, or end the script, in any case of letters.
    //language=RegExp
    assert.doesNotMatch(String(pageScript), /<!--|<\/?script/iu);
  });

  it("places a connector and an Orbit from its text alone, where nothing but the language is", () => {
    const placed = (/** @type {string} */ call) =>
      JSON.parse(
        vm.runInNewContext(`JSON.stringify((({ edges, connector, rings }) => ${call})((${pageScript})()))`),
      );
    const from = 'edges({ x: 0, y: 0, w: 100, h: 20 }, "", 16)';
    const to = 'edges({ x: 200, y: 100, w: 200, h: 20 }, "round", 16)';
    assert.deepEqual(placed(`connector(${from}, ${to}, 1, true)`), {
      line: "M100 13C150 13 150 110.98 192 110.98H192.48",
      head: "M200.48 110.98L192.48 114.98L192.48 106.98Z",
      towards: 1,
    });
    assert.deepEqual(placed("rings({ w: 60, h: 20 }, [[{ w: 40, h: 20 }]])"), {
      width: 132,
      height: 142,
      centre: { x: 36, y: 66 },
      tracks: [{ x: 0, y: 10, across: 132, items: [{ x: 46, y: -10 }] }],
    });
  });

  it("draws a page's Arrow from the box of its element to what is drawn at its end, as the page opens", () => {
    const document = /** @type {Tree} */ (
      /** @type {unknown} */ ({
        schema: "board-elements/1",
        kind: "work-board",
        title: "One Arrow",
        header: [
          { kind: "Chip", key: "from", text: "from", marks: [{ kind: "Arrow", to: "to" }] },
          { kind: "Line", key: "to", points: [{ x: 0, y: 4 }, { x: 50, y: 20 }] },
        ],
      })
    );
    // The boxes in the window, where the overlay stands 11 px in and 7 px down.
    /** @type {ReadonlyMap<string | undefined, Box>} */
    const boxes = new Map([
      ["wires", { x: 11, y: 7, w: 900, h: 400 }],
      ["sheet", { x: 11, y: 7, w: 900, h: 400 }],
      ["e1", { x: 11, y: 7, w: 100, h: 20 }],
      ["e2", { x: 211, y: 107, w: 50, h: 20 }],
    ]);
    const { all } = standIn(previewPage(document), ({ attributes }) => boxes.get(attributes.get("id")));
    const wires = all.filter(({ attributes }) => attributes.has("data-from"));
    const { line, head } = connector(
      edges({ x: 0, y: 0, w: 100, h: 20 }, "", 0),
      edges({ x: 200, y: 100, w: 50, h: 20 }, "line 0 4 50 20", 0),
      0,
      true,
    );
    assert.ok(head.startsWith("M200 104"), head);
    const drawn = wires.map(({ children }) => children.map(({ attributes }) => attributes.get("d")));
    assert.deepEqual(drawn, [[line, head]]);
  });
});
