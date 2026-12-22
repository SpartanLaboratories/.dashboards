// Holds src/elements/patterns.js on the values each pattern accepts and refuses: the stamps, with and without the u
// flag, the keys of an element and of a data document, an address and a path; and matches, which reads a value the
// engine cannot test as no match.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { matches, PATTERN_SOURCES, PATTERNS } from "../../../src/elements/patterns.js";

// The stamps the contract's schema test lists for $defs/stamp.
const ACCEPTED_STAMPS = [
  "2026-12-20T14:07:00Z",
  "1970-01-01T00:00:00Z",
  "0000-01-01T00:00:00Z",
  "0000-02-29T00:00:00Z",
  "2000-02-29T00:00:00Z",
  "2400-02-29T00:00:00Z",
  "2024-02-29T23:59:59Z",
  "2096-02-29T00:00:00Z",
  "2026-02-28T00:00:00Z",
  "2026-04-30T00:00:00Z",
  "2026-12-31T23:59:59Z",
  "9996-02-29T00:00:00Z",
  "9999-12-31T23:59:59Z",
];
const REFUSED_STAMPS = [
  "2026-12-20T14:07:00.000Z",
  "2026-12-20T14:07:00",
  "2026-12-20T14:07:00+00:00",
  "2026-12-20 14:07:00Z",
  "2026-12-20T14:07Z",
  "2026-12-20t14:07:00z",
  "26-12-20T14:07:00Z",
  " 2026-12-20T14:07:00Z",
  "2026-02-30T14:07:00Z",
  "2026-02-29T00:00:00Z",
  "2002-02-29T00:00:00Z",
  "2010-02-29T00:00:00Z",
  "1900-02-29T00:00:00Z",
  "2100-02-29T00:00:00Z",
  "9900-02-29T00:00:00Z",
  "2026-04-31T00:00:00Z",
  "2026-12-32T00:00:00Z",
  "2026-12-00T00:00:00Z",
  "2026-00-10T00:00:00Z",
  "2026-13-10T00:00:00Z",
  "2026-12-20T24:00:00Z",
  "2026-12-20T23:60:00Z",
  "2026-12-31T23:59:60Z",
  "2026-12-20T14:07:00Zjunk",
  "2026-12-20T14:07:00Z\n",
];

describe("src/elements/patterns.js", () => {
  it("accepts the 13 stamps and refuses the 25, with the u flag and without it", () => {
    assert.equal(ACCEPTED_STAMPS.length, 13);
    assert.equal(REFUSED_STAMPS.length, 25);
    for (const expression of [PATTERNS.stamp, new RegExp(PATTERN_SOURCES.stamp)]) {
      for (const stamp of ACCEPTED_STAMPS) {
        assert.equal(expression.test(stamp), true, `the stamp pattern (${expression.flags}) accepts ${stamp}`);
      }
      for (const stamp of REFUSED_STAMPS) {
        assert.equal(
          expression.test(stamp),
          false,
          `the stamp pattern (${expression.flags}) refuses ${JSON.stringify(stamp)}`,
        );
      }
    }
  });

  it("refuses the three stamps that a reader's date code reads as another time or none", () => {
    for (const stamp of ["2026-02-30T14:07:00Z", "2026-12-20T24:00:00Z", "2026-12-31T23:59:60Z"]) {
      assert.equal(PATTERNS.stamp.test(stamp), false, `the stamp pattern refuses ${stamp}`);
    }
  });

  it("takes an element's key with no character ECMA-262 counts as white space", () => {
    for (const key of ["a\u00a0b", "a\ufeffb", "a\u2028b", "a b", ""]) {
      assert.equal(PATTERNS.elementKey.test(key), false, `an element's key refuses ${JSON.stringify(key)}`);
    }
    assert.equal(PATTERNS.elementKey.test("a\u200bb"), true, "U+200B is no white space to ECMA-262");
    assert.equal(PATTERNS.selectionKey.test(" a "), true, "a selection key holds a character other than white space");
    assert.equal(PATTERNS.selectionKey.test("\u00a0 "), false, "a selection key of white space alone is refused");
  });

  it("takes a data document's key as the layout has it, and the names Windows reserves as Microsoft lists them", () => {
    const accepted = [
      "spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/5-contract/plan.json",
      "example-owner/repo/docs/plans/board.json",
      "example-owner/!aux/plan.json",
      // Microsoft's page, read on 2026-12-22, lists neither COM0 nor LPT0.
      "example-owner/repo/com0.json",
      "example-owner/repo/lpt0.json",
      "example-owner/com0/plan.json",
    ];
    const refused = [
      "example-owner/repo/con.json",
      "example-owner/repo/com1.json",
      "example-owner/repo/lpt9.json",
      "example-owner/repo/con.boards/plan.json",
      "spartanlaboratories/.dashboards/plan.json",
    ];
    for (const key of accepted) {
      assert.equal(PATTERNS.documentKey.test(key), true, `a data document's key accepts ${key}`);
    }
    for (const key of refused) {
      assert.equal(PATTERNS.documentKey.test(key), false, `a data document's key refuses ${key}`);
    }
  });

  it("takes an address of https: or http: and a path that stays in its repository", () => {
    assert.equal(PATTERNS.href.test("https://example.com/"), true);
    assert.equal(PATTERNS.href.test("http://example.com/a?b=c"), true);
    for (const href of ["javascript:void(0)", "ftp://example.com/", "mailto:someone@example.com", "https:// x"]) {
      assert.equal(PATTERNS.href.test(href), false, `an address refuses ${href}`);
    }
    for (const path of ["../notes.md", "a/../b", "docs/../../notes.md", "a\\b", "\\a", "/etc/passwd"]) {
      assert.equal(PATTERNS.path.test(path), false, `a path refuses ${path}`);
    }
    assert.equal(PATTERNS.path.test("docs/plans/board.json"), true);
    assert.equal(PATTERNS.path.test("C:/notes.md"), true, "the pattern lets a drive letter's colon through");
  });

  it("matches: a value the pattern takes, one it does not, and one the engine cannot test, read as no match", (t) => {
    assert.equal(matches("elementKey", "a"), true);
    assert.equal(matches("elementKey", "a b"), false);
    const exhausted = t.mock.method(PATTERNS.elementKey, "test", () => {
      throw new RangeError("Maximum call stack size exceeded");
    });
    const result = matches("elementKey", "a");
    exhausted.mock.restore();
    assert.equal(result, false);
  });

  it("matches: throws on whatever else the engine throws", (t) => {
    const other = new TypeError("not a RangeError");
    const failing = t.mock.method(PATTERNS.href, "test", () => {
      throw other;
    });
    /** @type {unknown} */
    let thrown;
    try {
      matches("href", "https://a");
    } catch (error) {
      thrown = error;
    }
    failing.mock.restore();
    assert.equal(thrown, other);
  });
});
