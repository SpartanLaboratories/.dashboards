// Holds src/preview/kinds.js to the contract: a drawer for each kind of element it holds and for no other, and no
// valid document's page with a part that could not be drawn.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ELEMENT_KINDS } from "../../../src/elements/names.js";
import { DRAWERS } from "../../../src/preview/kinds.js";
import { previewPage } from "../../../src/preview/page.js";
import { drawnDocuments } from "./support.js";

describe("src/preview/kinds.js", () => {
  it("holds its own drawer for each kind of element and for no other", () => {
    assert.deepEqual(Object.keys(DRAWERS).toSorted(), ELEMENT_KINDS.toSorted());
    assert.ok(Object.values(DRAWERS).every((drawer) => typeof drawer === "function"));
    assert.ok(Object.isFrozen(DRAWERS));
  });

  it("draws every element of a valid document", () => {
    const valid = drawnDocuments.filter(({ name }) => !name.startsWith("newer/"));
    assert.ok(valid.length > 1);
    for (const { name, document } of valid) {
      assert.ok(!previewPage(document).includes("This part could not be drawn"), name);
    }
  });
});
