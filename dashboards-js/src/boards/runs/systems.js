// The Legend of the colours a repository's systems are drawn in, and its entries, one for each colour with the names of
// its systems. Which systems stand in it is its caller's to say. Every function here is pure.
import { boxEntry, legendOf } from "../parts.js";
import { systemOf } from "./row.js";
import { systemTone } from "./states.js";

/** @import { GroupElement, LegendElement, Tone } from "../../elements/types.js" */
/** @import { WorkBoard } from "./types.js" */

/**
 * The tones a system is drawn in, in the order a Legend lists them.
 * @type {readonly Tone[]}
 */
export const TONES = Object.freeze([
  "system-1",
  "system-2",
  "system-3",
  "system-4",
  "system-5",
  "system-6",
  "system-7",
  "system-8",
  "system-9",
  "system-10",
  "system-11",
  "system-12",
  "plain",
  "neutral",
]);

/**
 * An entry for each colour some systems are drawn in.
 * @param {string} key  what each entry's key begins with, its tone after it
 * @param {WorkBoard} model
 * @param {readonly (string | undefined)[]} slugs  the systems, in the order a colour names them
 * @param {{ readonly none: string; readonly before?: string }} words  none, what stands for what has no system's
 *   colour; before, what each entry's words begin with
 * @returns {readonly GroupElement[]}  in the order of TONES, each name once
 */
export function systemEntries(key, model, slugs, { none, before = "" }) {
  /** @type {Map<Tone, Set<string>>} */
  const names = new Map();
  for (const slug of slugs) {
    const system = systemOf(model, slug);
    const tone = systemTone(system);
    const name = tone === "neutral" ? none : (system?.top ?? system?.name ?? system?.slug ?? "");
    names.set(tone, (names.get(tone) ?? new Set()).add(name));
  }
  return TONES.flatMap((tone) => {
    const drawn = names.get(tone);
    return drawn === undefined ? [] : [boxEntry(`${key}/${tone}`, { tone }, `${before}${[...drawn].join(", ")}`)];
  });
}

/**
 * The Legend of the colours some systems are drawn in, and of what marks a Row whose system is archived.
 * @param {string} key
 * @param {WorkBoard} model
 * @param {readonly (string | undefined)[]} slugs  the systems, in the order a colour names them
 * @returns {LegendElement | undefined}  undefined where it has no entry
 */
export function systemsLegend(key, model, slugs) {
  const archived = "⊟ archived, its system is archived: no longer developed, no colour of its own";
  return legendOf(key, "Systems", [
    ...systemEntries(key, model, slugs, { none: "no system colour" }),
    model.rows.some(({ systemArchived }) => systemArchived)
      ? boxEntry(`${key}/archived`, { tone: "neutral" }, archived)
      : undefined,
  ]);
}
