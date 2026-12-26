// The data the component tests of the repository work board's and the org work board's displays share: a repository's
// model made from a data document of a few fields, and the elements and words of a made tree found by key. It holds no
// expected value.
import assert from "node:assert/strict";
import { forestOf } from "../../../../src/boards/runs/forest.js";
import { placeOf } from "../../../../src/boards/work-board/kind.js";
import { readWorkBoard } from "../../../../src/boards/runs/read.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */
/** @typedef {import("../../../../src/boards/runs/types.js").WorkBoard} WorkBoard */
/** @typedef {import("../../../../src/boards/runs/types.js").Row} Row */
/** @typedef {import("../../../../src/boards/runs/forest.js").Forest} Forest */
/** @typedef {import("../../../../src/boards/parts.js").Place} Place */

/** The repository of the tests' boards. */
export const REPO = "o/r";

/**
 * The model of a data document.
 * @param {object} [fields]  its fields beside schema and repo, none when left out
 * @returns {WorkBoard}
 * @throws {assert.AssertionError} for a document with a problem
 */
export function modelOf(fields = {}) {
  const outcome = readWorkBoard({ schema: "work-board/1", repo: REPO, ...fields });
  assert.ok(outcome.success, JSON.stringify(outcome));
  return outcome.value;
}

/**
 * The model of a data document, with its tree and its place.
 * @param {object | undefined} fields  its fields beside schema and repo, none for undefined
 * @returns {{ readonly model: WorkBoard; readonly forest: Forest; readonly place: Place }}
 * @throws {assert.AssertionError} for a document with a problem, and for a tree nested too deep
 */
export function boardOf(fields) {
  const model = modelOf(fields);
  const forest = forestOf(model);
  assert.ok(forest !== undefined);
  return { model, forest, place: placeOf(model) };
}

/**
 * The model of one Row.
 * @param {object | undefined} fields  its fields beside its issue, 1, none for undefined
 * @returns {Row}
 * @throws {assert.AssertionError} for a Row with a problem
 */
export function rowOf(fields) {
  const [row] = modelOf({ rows: [{ issue: 1, ...fields }] }).rows;
  assert.ok(row !== undefined);
  return row;
}

/**
 * The elements an element holds, itself first, depth first.
 * @param {BoardElement} element
 * @returns {readonly BoardElement[]}
 */
export function elementsOf(element) {
  const held =
    element.kind === "Switch"
      ? [...(element.offChildren ?? []), ...(element.onChildren ?? [])]
      : "children" in element
        ? (element.children ?? [])
        : [];
  return [element, ...held.flatMap(elementsOf)];
}

/**
 * The element of a key in some elements.
 * @param {string} key
 * @param {...(BoardElement | undefined)} roots
 * @returns {BoardElement}
 * @throws {assert.AssertionError}  for a key no element has
 */
export function at(key, ...roots) {
  const element = roots.flatMap((root) => (root === undefined ? [] : elementsOf(root))).find((one) => one.key === key);
  assert.ok(element !== undefined, `no element ${key}`);
  return element;
}

/**
 * What an element says: its glyph and text, those of both sides of a DualStatePill, a moment as its stamp, a figure and
 * its children's words, nothing of what it says by colour alone.
 * @param {BoardElement} element
 * @returns {string}
 */
export function wordsOf(element) {
  const own = [
    "glyph" in element ? element.glyph : undefined,
    "text" in element ? element.text : undefined,
    "time" in element ? element.time : undefined,
    "figure" in element ? element.figure : undefined,
    ...(element.kind === "DualStatePill"
      ? [element.first, element.second].map((side) => `${side.glyph} ${side.text}`)
      : []),
  ];
  const held = "children" in element ? (element.children ?? []) : [];
  return [...own, ...held.map(wordsOf)].filter((words) => words !== undefined && words !== "").join(" ");
}

/**
 * The words of each element an element holds.
 * @param {BoardElement | undefined} element
 * @returns {readonly string[]}
 */
export function lines(element) {
  return element !== undefined && "children" in element ? (element.children ?? []).map(wordsOf) : [];
}

/**
 * The keys of the elements an element holds.
 * @param {BoardElement | undefined} element
 * @returns {readonly string[]}
 */
export function keys(element) {
  return element !== undefined && "children" in element ? (element.children ?? []).map(({ key }) => key) : [];
}
