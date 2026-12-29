// What the entries of an issue board's inspector are made of: a part that opens and shuts, a heading with a sentence or
// with a list of sentences under it, a fact that is a reference, and the name of a Row, which chooses it. Each gives
// undefined where it has nothing to say. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Disclosure, Text } from "../../elements/elements.js";
import { factGroup, headed, kept, proseGroup, titleWords } from "../parts.js";
import { referenceOf, rowKey } from "./references.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */

/**
 * A part of an entry, open, which can be shut.
 * @param {string} key
 * @param {string} text  its heading
 * @param {readonly (Types.BoardElement | undefined)[]} children  undefined ones are left out
 * @returns {Types.DisclosureElement | undefined}  undefined where nothing is left
 */
export function disclosed(key, text, children) {
  const held = kept(children);
  return held.length === 0 ? undefined : Disclosure({ key, text, open: true, children: held });
}

/**
 * A heading and a sentence under it.
 * @param {string} key
 * @param {string} words
 * @param {string | undefined} text
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}  undefined for no sentence
 */
export function headedProse(key, words, text, { place }) {
  return headed(key, words, [proseGroup(`${key}/text`, text, place)]);
}

/**
 * A heading and a list of sentences under it, each numbered from 1 under the heading's key.
 * @param {string} key
 * @param {string} words
 * @param {readonly string[]} texts
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}  undefined for an empty list
 */
export function headedList(key, words, texts, { place }) {
  return headed(
    key,
    words,
    texts.map((text, index) => proseGroup(`${key}/${index + 1}`, text, place)),
  );
}

/**
 * A fact that is a reference.
 * @param {string} key
 * @param {string} label
 * @param {string | undefined} address
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}  undefined for no address
 */
export function referenceFact(key, label, address, { refs }) {
  return factGroup(key, label, referenceOf(`${key}/ref`, address, refs));
}

/**
 * The name of a Row, which chooses it.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.TextElement}
 */
export function rowName(key, row, board) {
  const subject = rowKey(row, board.place);
  return Text({ key, subject, action: select({ keys: [subject] }), text: titleWords(row.name) ?? row.id });
}
