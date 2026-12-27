// What the component tests of the boards' displays find in a made tree: its elements, one of them by its key, and the
// words and the keys of what one holds; and the looks of a table as strings. It holds no expected value.
import assert from "node:assert/strict";

/** @typedef {import("../../../src/elements/types.js").BoardElement} BoardElement */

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
 * @param {...(BoardElement | undefined)} roots  an undefined one is passed over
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
 * @returns {readonly string[]}  empty for undefined and for an element that holds none
 */
export function lines(element) {
  return element !== undefined && "children" in element ? (element.children ?? []).map(wordsOf) : [];
}

/**
 * The keys of the elements an element holds.
 * @param {BoardElement | undefined} element
 * @returns {readonly string[]}  empty for undefined and for an element that holds none
 */
export function keys(element) {
  return element !== undefined && "children" in element ? (element.children ?? []).map(({ key }) => key) : [];
}

/**
 * A table's looks, each as one string.
 * @param {Readonly<Record<string, import("../../../src/boards/looks.js").Look>>} table
 * @returns {readonly string[]}  each state's name, glyph, word and tone, with planned after them for one that has it
 */
export function looks(table) {
  return Object.entries(table).map(
    ([key, { glyph, word, tone, planned }]) => `${key}: ${glyph} ${word}, ${tone}${planned ? ", planned" : ""}`,
  );
}
