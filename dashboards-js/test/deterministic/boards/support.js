// What the deterministic tests of the kinds of board and of what they share have in common: a JSON value frozen, or
// with its fields in another order, the keys of a tree, and the check that a module's functions give the same each
// time. Its name does not end in .test.js, so no test set runs it as a test.
import assert from "node:assert/strict";

/**
 * Freezes a JSON value in place, at every depth.
 * @param {unknown} value
 * @returns {unknown}  the value itself
 */
export function frozen(value) {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(frozen);
    Object.freeze(value);
  }
  return value;
}

/**
 * A JSON value with the fields of each object in reverse; each list keeps its order.
 * @param {unknown} value
 * @returns {unknown}  a new value; the one given is left as it was
 */
export function reversed(value) {
  if (Array.isArray(value)) {
    return value.map(reversed);
  }
  return typeof value === "object" && value !== null
    ? Object.fromEntries(Object.entries(value).toReversed().map(([name, held]) => [name, reversed(held)]))
    : value;
}

/**
 * The key of each element of a tree, depth first.
 * @param {unknown} value
 * @returns {readonly string[]}
 */
export function keysOf(value) {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  const own = "kind" in value && "key" in value ? [String(value.key)] : [];
  return [...own, ...Object.values(value).flatMap(keysOf)];
}

/**
 * A function of a module: call, a call of it whose arguments are frozen at every depth; expected, what the call gives,
 * by hand; and other, a call of it that gives something else.
 * @typedef {{ readonly call: () => unknown; readonly expected: unknown; readonly other: () => unknown }} Calls
 */

/**
 * Checks that each function gives what it should for the same frozen arguments each time, with a call for others
 * between.
 * @param {Readonly<Record<string, Calls>>} functions  by their names
 * @throws {assert.AssertionError} for a function that does not
 */
export function assertSteady(functions) {
  for (const [name, { call, expected, other }] of Object.entries(functions)) {
    assert.deepEqual(call(), expected, name);
    const between = other();
    assert.notDeepEqual(between, expected, name);
    assert.deepEqual(call(), expected, name);
    assert.deepEqual(other(), between, name);
  }
}
