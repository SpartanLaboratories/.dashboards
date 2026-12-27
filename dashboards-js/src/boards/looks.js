// How a board shows a state: its glyph, its word and its tone; the as-built states of a run's Rows; and the Pill, the
// marks and the Legend's entries a state is drawn with. Every table is frozen, its entries in the order a Legend lists
// them, and every function here is pure.
import { Pill } from "../elements/elements.js";
import { FullPulse, Ring } from "../elements/marks.js";
import { boxEntry } from "./parts.js";
import { knownFirst } from "./reading.js";

/** @import { GroupElement, Mark, PillElement, Tone } from "../elements/types.js" */
/** @import { Counts } from "./types.js" */

/**
 * How a state is shown: its glyph, its word and its tone; planned, for one that is not there yet, drawn dashed; and
 * meaning, what a Legend says of it.
 * @typedef {{
 *   readonly glyph: string;
 *   readonly word: string;
 *   readonly tone: Tone;
 *   readonly planned?: true;
 *   readonly meaning?: string;
 * }} Look
 */

//region Tables
/**
 * A table of states, frozen in place with each of its looks.
 * @template {string} K
 * @param {Readonly<Record<K, Look>>} looks
 * @returns {Readonly<Record<K, Look>>}  the table itself
 */
export function table(looks) {
  Object.values(looks).forEach(Object.freeze);
  return Object.freeze(looks);
}

/**
 * The names of a table, in its order.
 * @template {string} K
 * @param {Readonly<Record<K, unknown>>} looks
 * @returns {readonly K[]}
 */
export function namesOf(looks) {
  return /** @type {K[]} */ (Object.keys(looks));
}

/**
 * A name where a table holds it.
 * @template {string} K
 * @param {Readonly<Record<K, unknown>>} looks
 * @param {string | undefined} name
 * @returns {K | undefined}
 */
export function known(looks, name) {
  return name !== undefined && Object.hasOwn(looks, name) ? /** @type {K} */ (name) : undefined;
}
//endregion

//region As built
/** The as-built states of a run's Rows. */
export const AS_BUILT = table({
  "as-planned": { glyph: "✓", word: "as planned", tone: "good", meaning: "built as the verdict says" },
  amended: {
    glyph: "+",
    word: "amended",
    tone: "warning",
    meaning: "built as decided, plus changes added in implementation or review",
  },
  deviated: {
    glyph: "≠",
    word: "deviated",
    tone: "serious",
    meaning: "the decision itself changed; each difference listed",
  },
  dropped: { glyph: "✕", word: "dropped", tone: "critical", meaning: "not built, with the reason" },
  landed: { glyph: "✓", word: "landed", tone: "good", meaning: "merged into the default branch" },
  complete: {
    glyph: "☑",
    word: "complete",
    tone: "good",
    meaning: "implemented and the review approved; not merged yet",
  },
  "partially-built": {
    glyph: "◑",
    word: "partially built",
    tone: "plain",
    meaning: "a finished stage built part of it; a later stage builds the rest",
  },
  "in-progress": {
    glyph: "▶",
    word: "in progress",
    tone: "accent",
    meaning: "being worked on now: a stage, a Row a current stage builds, or a unit whose run is under way",
  },
  deferred: {
    glyph: "→",
    word: "deferred",
    tone: "neutral",
    planned: true,
    meaning: "not built here; moved to the issue named",
  },
  pending: { glyph: "…", word: "pending", tone: "neutral", planned: true, meaning: "not built yet" },
});

/**
 * The as-built states of a run's Rows that have a count over 0, those the board knows first, in their order.
 * @param {Counts} counts
 * @returns {readonly (Look & { readonly state: string; readonly count: number })[]}  a state the board does not know
 *   with the glyph ? and its own name as its word
 */
export function asBuiltParts(counts) {
  const order = knownFirst(namesOf(AS_BUILT));
  return counts
    .filter(([, count]) => count > 0)
    .toSorted(([first], [second]) => order(first, second))
    .map(([state, count]) => {
      const key = known(AS_BUILT, state);
      /** @type {Look} */
      const look = key === undefined ? { glyph: "?", word: state, tone: "neutral" } : AS_BUILT[key];
      return Object.freeze({ ...look, state, count });
    });
}
//endregion

//region Pills and marks
/**
 * A Pill in the look of a state.
 * @param {string} key
 * @param {Look} look
 * @param {string} [text]  its words, where they are more than the state's
 * @param {readonly Mark[]} [marks]
 * @returns {PillElement}
 */
export function pillOf(key, look, text = look.word, marks = []) {
  return Pill({
    key,
    tone: look.tone,
    ...(look.planned === true ? { state: "planned" } : {}),
    ...(marks.length > 0 ? { marks } : {}),
    text,
    glyph: look.glyph,
  });
}

/**
 * The mark of what is at work, held or up next.
 * @param {"active" | "held" | "next" | undefined} mark
 * @returns {readonly Mark[]}
 */
export function marksOf(mark) {
  if (mark === undefined) {
    return [];
  }
  return [mark === "active" ? FullPulse({ tone: "accent" }) : Ring({ tone: "accent" })];
}
//endregion

//region Legends
/**
 * An entry of a Legend for a state: its look, and its glyph and its words, then what it means.
 * @param {string} key
 * @param {Look} look
 * @param {string} [meaning]  what follows the state's word and a comma
 * @param {string} [word]  the state's word where it is written otherwise than the table has it
 * @returns {GroupElement}
 */
export function stateEntry(key, look, meaning, word = look.word) {
  const words = `${look.glyph} ${word}${meaning === undefined ? "" : `, ${meaning}`}`;
  return boxEntry(key, { tone: look.tone, planned: look.planned === true }, words);
}

const MARK_WORDS = Object.freeze(
  /** @type {const} */ ({
    active: "FullPulse, breathing: being worked on now",
    held: "Ring alone, still: being worked on, paused while the run waits on you",
    next: "UP NEXT still outer Ring: the next unit, not started",
  }),
);

/**
 * The entries of a Legend for the marks of what is at work, held and up next.
 * @param {string} key  the Legend's
 * @param {ReadonlySet<string | undefined>} drawn  the marks drawn: active, held and next
 * @returns {readonly GroupElement[]}
 */
export function markEntries(key, drawn) {
  return namesOf(MARK_WORDS)
    .filter((name) => drawn.has(name))
    .map((name) => boxEntry(`${key}/${name}`, { tone: "neutral", marks: marksOf(name) }, MARK_WORDS[name]));
}
//endregion
