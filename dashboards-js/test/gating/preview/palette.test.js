// Holds src/preview/palette.js, the package's own copy of the tones' colours, to the contract's token sets.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { TONES } from "../../../src/elements/names.js";
import { TONE_COLOURS } from "../../../src/preview/palette.js";
import { readContractJson } from "../contract/support.js";

describe("src/preview/palette.js", () => {
  it("holds the contract's 43 tones, each name with its light and its dark colour, in order", () => {
    const tokens = /** @type {{ readonly tones: readonly { name: string; light: string; dark: string }[] }} */ (
      /** @type {unknown} */ (readContractJson("tokens/tokens.json"))
    );
    assert.deepEqual(
      TONE_COLOURS,
      tokens.tones.map(({ name, light, dark }) => ({ name, light, dark })),
    );
    assert.equal(TONE_COLOURS.length, 43);
    assert.deepEqual(TONE_COLOURS.map(({ name }) => name).toSorted(), TONES.toSorted());
  });

  it("is frozen, and each entry", () => {
    assert.ok(Object.isFrozen(TONE_COLOURS));
    assert.ok(TONE_COLOURS.every((entry) => Object.isFrozen(entry)));
  });
});
