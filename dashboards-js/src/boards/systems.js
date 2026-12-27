// The colours a repository's systems are drawn in: a system by its slug, its tone, and the Legend of the colours, one
// entry for each with the names of its systems. Which systems stand in it is its caller's to say. Every function here
// is pure.
import { boxEntry, legendOf } from "./parts.js";

/** @import { GroupElement, LegendElement, Tone } from "../elements/types.js" */
/** @import { System } from "./types.js" */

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
 * The tone of a system.
 * @param {System | undefined} system
 * @returns {Tone}  its slot's, 1 to 12; plain for Internal Tooling and what is part of it; neutral for any other, for
 *   an archived system and for none
 */
export function systemTone(system) {
  if (system === undefined || system.status === "archived") {
    return "neutral";
  }
  if ((system.top ?? system.name ?? "").trim().toLowerCase() === "internal tooling") {
    return "plain";
  }
  const slot = system.slot ?? 0;
  return slot >= 1 && slot <= 12 ? /** @type {Tone} */ (`system-${slot}`) : "neutral";
}

/**
 * A system by its slug.
 * @param {{ readonly systems: readonly System[] }} model  a model that holds a repository's systems
 * @param {string | undefined} slug
 * @returns {System | undefined}  undefined for no slug, and for one no system has
 */
export function systemOf(model, slug) {
  return slug === undefined ? undefined : model.systems.find((system) => system.slug === slug);
}

/**
 * The names a colour stands for.
 * @param {{ readonly systems: readonly System[] }} model  a model that holds a repository's systems
 * @param {readonly (string | undefined)[]} slugs  the systems, in the order a colour names them
 * @param {string} none  what stands for what has no system's colour
 * @returns {readonly (readonly [Tone, readonly string[]])[]}  in the order of TONES, each name once
 */
export function systemNames(model, slugs, none) {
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
    return drawn === undefined ? [] : [/** @type {const} */ ([tone, [...drawn]])];
  });
}

/**
 * An entry for each colour some systems are drawn in.
 * @param {string} key  what each entry's key begins with, its tone after it
 * @param {{ readonly systems: readonly System[] }} model  a model that holds a repository's systems
 * @param {readonly (string | undefined)[]} slugs  the systems, in the order a colour names them
 * @param {{ readonly none: string; readonly before?: string }} words  none, what stands for what has no system's
 *   colour; before, what each entry's words begin with
 * @returns {readonly GroupElement[]}  in the order of TONES, each name once
 */
export function systemEntries(key, model, slugs, { none, before = "" }) {
  return systemNames(model, slugs, none).map(([tone, names]) =>
    boxEntry(`${key}/${tone}`, { tone }, `${before}${names.join(", ")}`),
  );
}

/**
 * The Legend of the colours some systems are drawn in, and of what marks an issue whose system is archived.
 * @param {string} key
 * @param {{ readonly systems: readonly System[] }} model  a model that holds a repository's systems
 * @param {readonly (string | undefined)[]} slugs  the systems, in the order a colour names them
 * @param {boolean} archived  whether a system of the board is archived
 * @returns {LegendElement | undefined}  undefined where it has no entry
 */
export function systemsLegend(key, model, slugs, archived) {
  const words = "⊟ archived, its system is archived: no longer developed, no colour of its own";
  return legendOf(key, "Systems", [
    ...systemEntries(key, model, slugs, { none: "no system colour" }),
    archived ? boxEntry(`${key}/archived`, { tone: "neutral" }, words) : undefined,
  ]);
}
