// A Tile as every board makes it: its name, its figure and its caption, and the bar of what the figure is made of with
// the bar's Legend. Every function here is pure.
import { ShareBar, Tile } from "../elements/elements.js";
import { boxEntry, captionOf, kept, legendOf } from "./parts.js";

/** @import { BoardElement, Mark, Tone } from "../elements/types.js" */

/**
 * A share of a Tile's bar: name, what its keys end with; value, how much of the bar it takes; text, its words; tone,
 * its colour; and planned, for one its Legend draws dashed.
 * @typedef {{
 *   readonly name: string;
 *   readonly value: number;
 *   readonly text: string;
 *   readonly tone: Tone;
 *   readonly planned?: boolean;
 * }} Share
 */

/**
 * A Tile: its name, its figure and its caption, and what else it holds.
 * @param {string} name  its name in its key
 * @param {string} text  the name it shows
 * @param {string} figure  the count or the words it shows large
 * @param {string | BoardElement | undefined} note  its caption, the caption's words or an element; undefined for none
 * @param {readonly (BoardElement | undefined)[]} [more]  undefined ones are left out
 * @param {readonly Mark[]} [marks]  none when left out
 * @returns {BoardElement}
 */
export function tileOf(name, text, figure, note, more = [], marks = []) {
  const key = `tile/${name}`;
  const caption = typeof note === "object" ? note : captionOf(`${key}/note`, note);
  return Tile({
    key,
    ...(marks.length === 0 ? {} : { marks }),
    text,
    figure,
    children: kept([caption, ...more]),
  });
}

/**
 * A Tile's bar and the bar's Legend.
 * @param {string} name  the Tile's name in its key
 * @param {readonly Share[]} shares  in the order the bar has them; one of value 0 is left out
 * @returns {readonly (BoardElement | undefined)[]}  empty where no share is left
 */
export function sharesOf(name, shares) {
  const drawn = shares.filter(({ value }) => value > 0);
  if (drawn.length === 0) {
    return [];
  }
  const key = `tile/${name}`;
  const parts = drawn.map((share) => ({
    key: `${key}/bar/${share.name}`,
    value: share.value,
    text: share.text,
    tone: share.tone,
  }));
  const entries = drawn.map((share) =>
    boxEntry(`${key}/legend/${share.name}`, { tone: share.tone, planned: share.planned === true }, share.text),
  );
  return [ShareBar({ key: `${key}/bar`, parts }), legendOf(`${key}/legend`, undefined, entries)];
}
