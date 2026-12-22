// Holds the constructors of src/elements/build.js to values of great length: a value too long for the regular
// expression engine to test against its pattern is refused by the pattern, naming the field; values a million
// characters long are tested in a bounded time; and a value far longer than its most characters is refused by its
// length alone, without a walk of its characters, which for a long enough value would exhaust the memory.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "../../../src/elements/build.js";

/**
 * Runs a call while counting the walks of a string by its characters, as a spread or a for-of makes them.
 * @param {() => unknown} call
 * @returns {number}  the walks the call made
 */
function stringWalks(call) {
  const walk = String.prototype[Symbol.iterator];
  let walks = 0;
  String.prototype[Symbol.iterator] = function counted() {
    walks += 1;
    return walk.call(this);
  };
  try {
    call();
  } finally {
    String.prototype[Symbol.iterator] = walk;
  }
  return walks;
}

describe("src/elements/build.js", () => {
  it("refuses a value too long for the engine to test by its pattern, naming the field", () => {
    assert.throws(() => build("openFile", { path: `${"a/".repeat(4_000_000)}a` }), {
      name: "TypeError",
      message: /^openFile: the "path" field must be a file's path in its repository /,
    });
    assert.throws(() => build("openBoard", { board: `o/r/${"a/".repeat(8_400_000)}x.json` }), {
      name: "TypeError",
      message: /^openBoard: the "board" field must be the key of a data document /,
    });
    assert.throws(() => build("Box", { key: "\u{1F600}".repeat(8_400_000) }), {
      name: "TypeError",
      message: /^Box: the "key" field must be a key /,
    });
  });

  it("tests href, path and documentKey values a million characters long in seconds", () => {
    const start = performance.now();
    const href = `https://${"a".repeat(1_000_000)}`;
    assert.equal(build("openLink", { href })["href"], href);
    const path = `${"a/".repeat(500_000)}a`;
    assert.equal(build("openFile", { path })["path"], path);
    assert.throws(() => build("openBoard", { board: `o/r/${"a/".repeat(500_000)}x.json` }), {
      name: "TypeError",
      message: /^openBoard: the "board" field must be 160 characters long or less\. /,
    });
    const elapsed = performance.now() - start;
    assert.ok(elapsed < 10_000, `the constructors took ${Math.round(elapsed)} ms`);
  });

  it("refuses a key of a data document more than twice too long without walking its characters", () => {
    const board = `o/r/${"a".repeat(1_000)}.json`;
    const walks = stringWalks(() =>
      assert.throws(() => build("openBoard", { board }), { name: "TypeError", message: /160 characters long or less/ }),
    );
    assert.equal(walks, 0);
  });
});
