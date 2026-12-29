// What the nonfunctional tests of the kinds of board share: the places of a board's data, the data with one of them
// changed, what stands there in turn, and the rules a kind's problems name. Its name does not end in .test.js, so no
// test set runs it as a test.

/** @typedef {readonly (string | number)[]} Path */

/** The rules of the problems the kinds give. */
export const RULES = new Set([
  "data-document",
  "field-required",
  "field-type",
  "field-form",
  "entry-once",
  "tree-depth",
]);
/** What stands in a field's place, each once: a value of every type, and strings of odd forms. */
export const ODD = [
  null,
  true,
  -1.5,
  // A name that every object has: a table read by it without asking whether it holds it gives a function.
  "constructor",
  [],
  {},
  "",
  "`#1` ``o/r#2 #0 `",
  // Far longer than the 160 characters a document key may have.
  "x".repeat(50_000),
  "../../../../x/dashboard.html",
  "file:///C:/x/dashboard.html",
  "\ud800",
];

/**
 * A place of each distinct form in a JSON value, the index of a list counted as one place.
 * @param {unknown} value
 * @returns {readonly Path[]}
 */
export function placesOf(value) {
  /** @type {Map<string, Path>} */
  const places = new Map();
  /** @param {unknown} held @param {Path} path @param {string} form */
  const visit = (held, path, form) => {
    if (typeof held !== "object" || held === null) {
      return;
    }
    for (const [name, inner] of Object.entries(held)) {
      const step = Array.isArray(held) ? Number(name) : name;
      const at = `${form}/${Array.isArray(held) ? "*" : name}`;
      if (!places.has(at)) {
        places.set(at, [...path, step]);
      }
      visit(inner, [...path, step], at);
    }
  };
  visit(value, [], "");
  return [...places.values()];
}

/**
 * A copy of a JSON value with one place changed; the value itself is left as it was.
 * @param {unknown} value
 * @param {Path} path
 * @param {(holder: Record<string | number, unknown>, name: string | number) => void} change
 * @returns {unknown}
 */
export function changed(value, path, change) {
  const copy = structuredClone(value);
  let holder = /** @type {Record<string | number, unknown>} */ (copy);
  for (const step of path.slice(0, -1)) {
    holder = /** @type {Record<string | number, unknown>} */ (holder[step]);
  }
  change(holder, path.at(-1) ?? "");
  return copy;
}

/**
 * Whether a JSON Pointer leads to a place of a JSON value.
 * @param {unknown} value
 * @param {string} at
 * @returns {boolean}
 */
export function leads(value, at) {
  let held = value;
  // '~1' is read before '~0': '~01' stands for the text '~1', and with '~0' read first it would become a '/'.
  for (const step of at.split("/").slice(1).map((name) => name.replaceAll("~1", "/").replaceAll("~0", "~"))) {
    if (typeof held !== "object" || held === null || !Object.hasOwn(held, step)) {
      return false;
    }
    held = /** @type {Record<string, unknown>} */ (held)[step];
  }
  return true;
}
