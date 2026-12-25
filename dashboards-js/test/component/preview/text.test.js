// Holds src/preview/text.js: the escapes, the characters that cannot be seen, and the cut of a name.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { attributeText, isShown, plainText, shorten, textHtml } from "../../../src/preview/text.js";

/** @param {string} point @returns {string} */
const ch = (point) => `<span class="ch">${point}</span>`;

// Each text, whether all of it can be seen, and what the page, a terminal and an attribute get of it.
/** @type {readonly (readonly [string, string, boolean, string, string, string])[]} */
const TEXTS = [
  ["markup", "a<b>&\"'", true, "a&lt;b&gt;&amp;&quot;&#39;", "a<b>&\"'", "a&lt;b&gt;&amp;&quot;&#39;"],
  ["U+0000", "a\0b", false, `a${ch("U+0000")}b`, "a[U+0000]b", "a[U+0000]b"],
  ["CR LF", "a\r\nb", false, `a${ch("U+000D")}\nb`, "a[U+000D][U+000A]b", "a[U+000D][U+000A]b"],
  ["a line feed", "a\nb", true, "a\nb", "a[U+000A]b", "a[U+000A]b"],
  ["a tab", "a\tb", true, "a\tb", "a\tb", "a\tb"],
  ["a lone surrogate", "a\uD83Db", false, `a${ch("U+D83D")}b`, "a[U+D83D]b", "a[U+D83D]b"],
  ["an emoji", "a\u{1F600}b", true, "a\u{1F600}b", "a\u{1F600}b", "a\u{1F600}b"],
  ["U+202E", "a\u202Eb", false, `a${ch("U+202E")}b`, "a[U+202E]b", "a[U+202E]b"],
  ["U+202A", "a\u202Ab", false, `a${ch("U+202A")}b`, "a[U+202A]b", "a[U+202A]b"],
  ["U+2066", "a\u2066b", false, `a${ch("U+2066")}b`, "a[U+2066]b", "a[U+2066]b"],
  ["U+2069", "a\u2069b", false, `a${ch("U+2069")}b`, "a[U+2069]b", "a[U+2069]b"],
  ["U+007F", "a\u007Fb", false, `a${ch("U+007F")}b`, "a[U+007F]b", "a[U+007F]b"],
  ["U+FDD0", "\uFDD0", false, ch("U+FDD0"), "[U+FDD0]", "[U+FDD0]"],
  ["U+10FFFF", "\u{10FFFF}", false, ch("U+10FFFF"), "[U+10FFFF]", "[U+10FFFF]"],
  ["U+FEFF", "\uFEFFa", false, `${ch("U+FEFF")}a`, "[U+FEFF]a", "[U+FEFF]a"],
  ["U+0085", "\u0085", false, ch("U+0085"), "[U+0085]", "[U+0085]"],
  ["nothing", "", true, "", "", ""],
];

// The first code point of each plane of Unicode.
const PLANES = Array.from({ length: 17 }, (_, plane) => plane * 0x10000);
// Every range of characters that cannot be seen, by its first and its last code point: the controls but the tab and the
// line feed, the byte order mark, what turns a text's direction, the surrogates, and the noncharacters, which are one
// range and the last two code points of each plane.
/** @type {readonly (readonly [number, number])[]} */
const UNSEEN = [
  [0x0000, 0x0008],
  [0x000b, 0x001f],
  [0x007f, 0x009f],
  [0xfeff, 0xfeff],
  [0x202a, 0x202e],
  [0x2066, 0x2069],
  [0xd800, 0xdfff],
  [0xfdd0, 0xfdef],
  ...PLANES.map((plane) => /** @type {const} */ ([plane + 0xfffe, plane + 0xffff])),
];

describe("src/preview/text.js", () => {
  for (const [name, text, shown, html, plain, attribute] of TEXTS) {
    it(`writes ${name} for the page, a terminal and an attribute`, () => {
      assert.equal(isShown(text), shown);
      assert.equal(textHtml(text), `<bdi>${html}</bdi>`);
      assert.equal(plainText(text), plain);
      assert.equal(attributeText(text), attribute);
    });
  }

  it("marks every character that cannot be seen, from the first of its range to the last, and none beside it", () => {
    for (const [first, last] of UNSEEN) {
      // The one before the range and the one after it too, where there is one.
      for (let point = Math.max(0, first - 1); point <= Math.min(0x10ffff, last + 1); point += 1) {
        const character = String.fromCodePoint(point);
        const name = `U+${point.toString(16).toUpperCase().padStart(4, "0")}`;
        const unseen = point >= first && point <= last;
        assert.equal(isShown(character), !unseen, name);
        assert.equal(textHtml(character), `<bdi>${unseen ? ch(name) : character}</bdi>`, name);
      }
    }
  });

  it("shortens a text to 60 code points, its white space as single spaces, and halves no character", () => {
    assert.equal(shorten("x".repeat(60)), "x".repeat(60));
    assert.equal(shorten("x".repeat(61)), `${"x".repeat(59)}…`);
    assert.equal(shorten("  a \t\r\n b  "), "a b");
    assert.equal(shorten(" \n "), "");
    assert.equal(shorten("\u{1F600}".repeat(60)), "\u{1F600}".repeat(60));
    assert.equal(shorten(`${"x".repeat(58)}${"\u{1F600}".repeat(3)}`), `${"x".repeat(58)}\u{1F600}…`);
    assert.equal(shorten("\u{1F600}".repeat(1_000)), `${"\u{1F600}".repeat(59)}…`);
  });
});
