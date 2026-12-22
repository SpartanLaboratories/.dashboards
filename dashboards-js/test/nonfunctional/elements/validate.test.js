// Holds src/elements/validate.js to documents of great size and depth: a header of 200,000 Chips; a Group of 200,000
// Chips that share one key, each a problem; a chain of 200,000 Groups, each the single child of the one before, which a
// walk by recursion could not read; Groups nested 2,000 deep, the last holding 4,000 Chips, whose places are long; and
// values too long for the regular expression engine to test against their patterns; values a million characters long
// that it tests in a bounded time; and a value far longer than its most characters, refused by its length alone.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validate } from "../../../src/elements/validate.js";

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

const COUNT = 200_000;

/**
 * A board-elements/1 document whose header holds these elements.
 * @param {readonly unknown[]} header
 * @returns {Record<string, unknown>}
 */
function board(header) {
  return { schema: "board-elements/1", kind: "work-board", title: "Large", header };
}

describe("src/elements/validate.js", () => {
  it("gives no problem for a header that holds 200,000 Chips with distinct keys", () => {
    const header = Array.from({ length: COUNT }, (_, index) => ({ kind: "Chip", key: `chip-${index}`, text: "x" }));
    assert.deepEqual(validate(board(header)), []);
  });

  it("gives a key-once for each of 200,000 Chips of one Group that share one key but the first", () => {
    const children = Array.from({ length: COUNT }, () => ({ kind: "Chip", key: "chip", text: "x" }));
    const problems = validate(board([{ kind: "Group", key: "group", children }]));
    assert.equal(problems.length, COUNT - 1);
    assert.deepEqual([problems[0]?.at, problems.at(-1)?.at], [
      "/header/0/children/1/key",
      `/header/0/children/${COUNT - 1}/key`,
    ]);
  });

  it("reads a chain of 200,000 Groups without throwing, and finds a repeated key at the bottom at its place", () => {
    /** @type {Record<string, unknown>} */
    const top = { kind: "Group", key: "group-0" };
    let current = top;
    let at = "/header/0";
    for (let depth = 1; depth < COUNT; depth += 1) {
      /** @type {Record<string, unknown>} */
      const child = { kind: "Group", key: `group-${depth}` };
      current["children"] = [child];
      current = child;
      at += "/children/0";
    }
    current["children"] = [{ kind: "Chip", key: "group-0", text: "x" }];
    /** @type {readonly import("../../../src/elements/types.js").Problem[]} */
    let problems = [];
    assert.doesNotThrow(() => {
      problems = validate(board([top]));
    });
    assert.deepEqual(
      problems.map((problem) => [problem.rule, problem.at]),
      [["key-once", `${at}/children/0/key`]],
    );
  });

  it("orders the problems of Groups nested 2,000 deep, the last holding 4,000 Chips, in under 10 seconds", () => {
    /** @type {Record<string, unknown>} */
    const top = { kind: "Group", key: "group-0" };
    let current = top;
    let at = "/header/0";
    for (let depth = 1; depth < 2_000; depth += 1) {
      /** @type {Record<string, unknown>} */
      const child = { kind: "Group", key: `group-${depth}` };
      current["children"] = [child];
      current = child;
      at += "/children/0";
    }
    const chips = Array.from({ length: 4_000 }, (_, index) => ({ kind: "Chip", key: `chip-${index}`, text: "x" }));
    current["children"] = [...chips, { kind: "Chip", key: "chip-0", text: "x" }];
    const start = performance.now();
    const problems = validate(board([top]));
    const elapsed = performance.now() - start;
    assert.deepEqual(
      problems.map((problem) => [problem.rule, problem.at]),
      [["key-once", `${at}/children/4000/key`]],
    );
    assert.ok(elapsed < 10_000, `the validation took ${Math.round(elapsed)} ms`);
  });

  it("gives a pattern problem for a value the engine cannot test, and tests a million characters in seconds", () => {
    const button = (/** @type {string} */ key, /** @type {Record<string, unknown>} */ action) => ({
      kind: "Button",
      key,
      text: "x",
      action,
    });
    const tooLongKey = "\u{1F600}".repeat(8_400_000);
    const start = performance.now();
    const problems = validate(
      board([
        button("too-long-path", { kind: "openFile", path: `${"a/".repeat(4_000_000)}a` }),
        button("too-long-board", { kind: "openBoard", board: `o/r/${"a/".repeat(8_400_000)}x.json` }),
        { kind: "Box", key: tooLongKey },
        { kind: "Gauge", key: `${tooLongKey}g` },
        button("long-href", { kind: "openLink", href: `https://${"a".repeat(1_000_000)}` }),
        button("long-path", { kind: "openFile", path: `${"a/".repeat(500_000)}a` }),
        button("long-board", { kind: "openBoard", board: `o/r/${"a/".repeat(500_000)}x.json` }),
      ]),
    );
    const elapsed = performance.now() - start;
    assert.deepEqual(
      problems.map((problem) => [problem.keyword ?? problem.rule, problem.at]),
      [
        ["pattern", "/header/0/action/path"],
        ["pattern", "/header/1/action/board"],
        ["maxLength", "/header/1/action/board"],
        ["pattern", "/header/2/key"],
        ["discriminator", "/header/3"],
        ["maxLength", "/header/6/action/board"],
      ],
    );
    assert.ok(elapsed < 10_000, `the validation took ${Math.round(elapsed)} ms`);
  });

  it("refuses a key of a data document more than twice too long without walking its characters", () => {
    const action = { kind: "openBoard", board: `o/r/${"a".repeat(1_000)}.json` };
    /** @type {readonly import("../../../src/elements/types.js").Problem[]} */
    let problems = [];
    const walks = stringWalks(() => {
      problems = validate(board([{ kind: "Button", key: "b", text: "x", action }]));
    });
    assert.equal(walks, 0);
    assert.deepEqual(
      problems.map((problem) => [problem.keyword, problem.at]),
      [["maxLength", "/header/0/action/board"]],
    );
  });
});
