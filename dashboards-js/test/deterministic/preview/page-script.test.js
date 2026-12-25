// Holds the geometry of src/preview/page-script.js to be pure: the same boxes and sizes give the same places, whatever
// was placed between and whichever run of the script places them, and none is changed.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pageScript } from "../../../src/preview/page-script.js";

/** @import { PageScript } from "../../../src/preview/page-script.js" */

const { edges, connector, rings } = pageScript();

const box = (/** @type {number} */ x, /** @type {number} */ y) => ({ x, y, w: 40, h: 20 });
// Two boxes side by side each way, one above the other, and one and the same.
const PAIRS = [[box(0, 0), box(200, 50)], [box(200, 50), box(0, 0)], [box(0, 0), box(0, 90)], [box(5, 5), box(5, 5)]];
const CENTRE = { w: 80, h: 20 };
const TRACKS = [[{ w: 30, h: 20 }], [], [{ w: 50, h: 20 }, { w: 10, h: 90 }, { w: 40, h: 40 }]];

describe("src/preview/page-script.js", () => {
  it("gives two boxes one connector, others placed between, and changes neither box", () => {
    const pairs = structuredClone(PAIRS);
    /** @param {Pick<PageScript, "edges" | "connector">} script */
    const all = (script) =>
      pairs.flatMap((pair) => {
        const [from, to] = pair.map((one) => script.edges(one, "round", 16));
        assert.ok(from && to);
        return [script.connector(from, to, 0, true), script.connector(from, to, 2, false)];
      });
    const first = all({ edges, connector });
    rings(CENTRE, TRACKS);
    assert.deepEqual(all({ edges, connector }), first);
    assert.deepEqual(all(pageScript()), first);
    assert.deepEqual(pairs, PAIRS);
    pairs.flat().forEach((one) => Object.freeze(one));
    assert.deepEqual(all({ edges, connector }), first);
  });

  it("gives an Orbit's sizes one set of places, another's placed between, and changes none", () => {
    const [centre, tracks] = structuredClone([CENTRE, TRACKS]);
    const first = rings(centre, tracks);
    assert.notDeepEqual(rings({ w: 500, h: 500 }, [[CENTRE]]), first);
    assert.deepEqual(rings(centre, tracks), first);
    assert.deepEqual(pageScript().rings(centre, tracks), first);
    assert.deepEqual([centre, tracks], [CENTRE, TRACKS]);
    tracks.flat().forEach((one) => Object.freeze(one));
    tracks.forEach((track) => Object.freeze(track));
    assert.deepEqual(rings(Object.freeze(centre), Object.freeze(tracks)), first);
  });
});
