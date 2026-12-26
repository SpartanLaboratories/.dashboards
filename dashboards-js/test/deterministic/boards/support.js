// What the deterministic tests of the kinds of board share: a JSON value frozen, or with its fields in another order,
// and the keys of a tree. Its name does not end in .test.js, so no test set runs it as a test.

/**
 * A JSON value, frozen at every depth.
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
 * @returns {unknown}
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
