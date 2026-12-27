// A run's visits to its steps, as every board draws them: what identifies and names each, the visits as the parts of a
// bar, and the entries of a Legend for the kinds of work they are. Every function here is pure.
import { formatStamp } from "./calendar.js";
import { WORK_KINDS, workKind, workTone } from "./names.js";
import { legendEntry, sampleBox } from "./parts.js";
import { spanWords } from "./words.js";

/** @import { GroupElement, Part, Tone } from "../elements/types.js" */
/** @import { WorkKind } from "./names.js" */
/** @import { Visit } from "./types.js" */

/**
 * A visit's identity, which its elements' keys hold.
 * @param {Visit} args  the visit, which gives step and from
 * @returns {string}  <step>/<from>
 */
export function visitIdentity({ step, from }) {
  return `${step}/${formatStamp(from)}`;
}

/**
 * What a visit is called.
 * @param {Visit} args  the visit, which gives label and step
 * @returns {string}  its label, else its step's id
 */
export function visitWords({ label, step }) {
  return label ?? step;
}

/**
 * A run's visits as the parts of a Timeline or a Bar, in their order, each as long as its seconds.
 * @template {Visit} V
 * @param {readonly V[]} visits
 * @param {string} key  the key each visit's identity follows
 * @param {{
 *   readonly identity?: (visit: V) => string;
 *   readonly length?: (visit: V) => string;
 * }} [options]  identity, what a visit's key ends with, its step and its start when left out; length, a visit's time in
 *   words, that from its start to its end when left out
 * @returns {readonly Part[]}
 */
export function visitParts(visits, key, options = {}) {
  const { identity = visitIdentity, length = ({ from, to }) => spanWords(to - from) } = options;
  return visits.map((visit) => {
    const { family, shade, from, to } = visit;
    return {
      key: `${key}/${identity(visit)}`,
      value: to - from,
      text: `${visitWords(visit)} (${workKind(family)}): ${length(visit)}`,
      tone: workTone(family, shade),
    };
  });
}

/**
 * The entries of a Legend for the kinds of work some visits have, each with a sample of every tone they have of it.
 * @param {string} key  the Legend's
 * @param {readonly Visit[]} visits
 * @param {(kind: WorkKind) => string} name  what the Legend calls a kind
 * @returns {readonly GroupElement[]}
 */
export function kindEntries(key, visits, name) {
  const tones = new Set(visits.map(({ family, shade }) => workTone(family, shade)));
  return WORK_KINDS.flatMap((kind) => {
    const entry = `${key}/kind-${kind}`;
    const samples = ["a", "b"].flatMap((end) => {
      const tone = /** @type {Tone} */ (`work-${kind}-${end}`);
      return tones.has(tone) ? [sampleBox(`${entry}/${end}`, tone)] : [];
    });
    return samples.length === 0 ? [] : [legendEntry(entry, samples, name(kind))];
  });
}
