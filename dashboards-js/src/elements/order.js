// The order of a document's problems: the order their places stand in the document's text. The problems' places are
// gathered into a tree of their segments, and the document is walked along that tree alone, so that the order costs
// what the problems' places hold and not a place for every value of the document. The walk is iterative, with a work
// list, so that a document's depth costs heap and not stack. Every function here is pure.

/** @typedef {import("./types.js").Problem} Problem */

/**
 * A place in the tree of the problems' places: the indexes of the problems that stand at it, in the order they were
 * given in, and the places below it, by their segment, unescaped.
 * @typedef {{ readonly here: number[]; readonly below: Map<string, Branch> }} Branch
 */

// An index of a list, as a segment of a JSON Pointer writes it: 0, or a digit other than 0 and digits after it.
//language=RegExp
const INDEX = /^(?:0|[1-9][0-9]*)$/u;

/**
 * The segments of a JSON Pointer, each unescaped: ~1 read as '/', then ~0 as '~'.
 * @param {string} at  a JSON Pointer
 * @returns {readonly string[]}  empty for "", the document
 */
function segmentsOf(at) {
  if (at === "") {
    return [];
  }
  return at
    .slice(1)
    .split("/")
    .map((segment) => segment.replaceAll("~1", "/").replaceAll("~0", "~"));
}

/**
 * The tree of the places of problems.
 * @param {readonly Problem[]} problems
 * @returns {Branch}  the document's place, at its root
 */
function treeOf(problems) {
  /** @type {Branch} */
  const root = { here: [], below: new Map() };
  problems.forEach((problem, index) => {
    let branch = root;
    for (const segment of segmentsOf(problem.at)) {
      let next = branch.below.get(segment);
      if (next === undefined) {
        next = { here: [], below: new Map() };
        branch.below.set(segment, next);
      }
      branch = next;
    }
    branch.here.push(index);
  });
  return root;
}

/**
 * The places below a value that the tree holds and the value has, each with the value there, in the order the value
 * holds them: of an object, the fields named as an array index (0, or a whole number below 4294967295 with no leading
 * 0) first, in ascending order, as Object.keys gives them, then the others in the order its text writes them; a list's
 * entries from the first.
 * @param {unknown} value
 * @param {Branch} branch  the value's place in the tree
 * @returns {readonly (readonly [unknown, Branch])[]}
 */
function belowOf(value, branch) {
  if (typeof value !== "object" || value === null || branch.below.size === 0) {
    return [];
  }
  /** @type {(readonly [unknown, Branch])[]} */
  const found = [];
  if (Array.isArray(value)) {
    const indexes = [...branch.below.keys()]
      .filter((segment) => INDEX.test(segment) && Object.hasOwn(value, segment))
      .map(Number)
      .toSorted((first, second) => first - second);
    for (const index of indexes) {
      found.push([value[index], /** @type {Branch} */ (branch.below.get(String(index)))]);
    }
    return found;
  }
  const fields = /** @type {Readonly<Record<string, unknown>>} */ (value);
  for (const name of Object.keys(fields)) {
    const next = branch.below.get(name);
    if (next !== undefined) {
      found.push([fields[name], next]);
    }
  }
  return found;
}

/**
 * The problems in the order their places stand in the document's text: a value's before those of what it holds; of an
 * object, the fields named as an array index (0, or a whole number below 4294967295 with no leading 0) first, in
 * ascending order, as Object.keys gives them, then the others in the order its text writes them; a list's entries from
 * the first. Problems at one place keep the order they were given in; a problem whose place the document lacks stands
 * after every other, in the order given.
 * @param {unknown} document  the document the problems were found in
 * @param {readonly Problem[]} problems
 * @returns {readonly Problem[]}  a new list, frozen
 */
export function inDocumentOrder(document, problems) {
  /** @type {Problem[]} */
  const ordered = [];
  /** @type {boolean[]} */
  const placed = [];
  /** @type {(readonly [unknown, Branch])[]} */
  const work = [[document, treeOf(problems)]];
  for (let next = work.pop(); next !== undefined; next = work.pop()) {
    const [value, branch] = next;
    for (const index of branch.here) {
      ordered.push(/** @type {Problem} */ (problems[index]));
      placed[index] = true;
    }
    const below = belowOf(value, branch);
    // Pushed last to first, so that the work list pops the places below in the order the value holds them.
    for (let index = below.length - 1; index >= 0; index -= 1) {
      work.push(/** @type {readonly [unknown, Branch]} */ (below[index]));
    }
  }
  problems.forEach((problem, index) => {
    if (placed[index] !== true) {
      ordered.push(problem);
    }
  });
  return Object.freeze(ordered);
}
