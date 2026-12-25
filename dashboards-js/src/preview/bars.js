// The drawing of the bars: a Bar, a ShareBar and a Timeline as parts at their shares, a SlotBar as slots, a StatBar as
// one part of its total and a StepBar as chevrons, each with its entries or its words under it. Its one arithmetic is
// of shares and of durations. Every function is pure and total over a valid document.
import { STEP_STATUSES } from "../elements/names.js";
import { MANY } from "./bounds.js";
import { factHtml, holder, nameHtml, nameOr, said, toneOr } from "./boxes.js";
import { idOf } from "./numbering.js";
import { textHtml } from "./text.js";

/** @import { BarElement, ShareBarElement, SlotBarElement, StatBarElement } from "../elements/types.js" */
/** @import { StepBarElement, StepStatus, TimelineElement, Tone } from "../elements/types.js" */
/** @import { Piece, Place } from "./boxes.js" */

// A step's chevron, stretched to the step's size: a notch in its left side and a point at its right one, each a tenth
// of its width deep.
const CHEVRON =
  '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
  '<path d="M0 0H90L100 50L90 100H0L10 50Z"/></svg>';

// Each status in words, with a sign before it but for a step still to do.
/** @type {Readonly<Record<StepStatus, string>>} */
const STATUS_WORDS = Object.freeze({ done: "✓ done", current: "▸ current", todo: "to do" });

//region Arithmetic
/**
 * The share of each value in the total of them all, in percent; all 0 where every value is 0. The shares are finite for
 * any finite values. Pure.
 * @param {readonly number[]} values  each 0 or more
 * @returns {readonly number[]}
 */
export function sharesOf(values) {
  const greatest = values.reduce((most, value) => Math.max(most, value), 0);
  if (greatest === 0) {
    return values.map(() => 0);
  }
  // Each value is divided by the greatest before they are added, since two numbers near the largest a number holds add
  // up to no finite one.
  const total = values.reduce((sum, value) => sum + value / greatest, 0);
  return values.map((value) => (value / greatest / total) * 100);
}

/**
 * A duration as its hours, minutes and seconds, each only where it is over 0, such as "1 h 30 min"; "0 s" for none.
 * Pure.
 * @param {number} seconds  a whole number from 0
 * @returns {string}
 */
export function durationText(seconds) {
  /** @type {readonly (readonly [number, string])[]} */
  const units = [
    [Math.floor(seconds / 3600), "h"],
    [Math.floor((seconds % 3600) / 60), "min"],
    [seconds % 60, "s"],
  ];
  return (
    units
      .filter(([count]) => count > 0)
      .map(([count, unit]) => `${count} ${unit}`)
      .join(" ") || "0 s"
  );
}

/**
 * A share as the value of a width, in percent with four decimals at most.
 * @param {number} share
 * @returns {string}
 */
function width(share) {
  return `width:${Math.round(share * 10_000) / 10_000}%`;
}
//endregion

/**
 * A line under a bar on one of its parts or slots: a swatch, its words and its facts.
 * @param {{ readonly key: string; readonly tone?: Tone }} part
 * @param {Tone} tone  the tone it is drawn in
 * @param {string} words  as HTML
 * @returns {string}  HTML
 */
function entryHtml(part, tone, words) {
  const facts = factHtml([`key ${textHtml(part.key)}`, `tone ${nameHtml(part.tone, tone)}`]);
  return `<div class="entry"><span class="swatch t-${tone}"></span> ${words} ${facts}</div>`;
}

/**
 * A Bar, a ShareBar or a Timeline: its parts side by side, each at its share of the total, and an entry for each with
 * its value, and its share as well on a ShareBar and a Timeline. A Timeline's values are whole seconds, written as a
 * duration. A part's tone is its own, else the bar's. Pure.
 * @param {BarElement | ShareBarElement | TimelineElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
export function partsBar(element, place) {
  const own = toneOr(element.tone, "neutral");
  const shares = sharesOf(element.parts.map(({ value }) => value));
  /** @type {string[]} */
  const strip = [];
  /** @type {string[]} */
  const entries = [];
  element.parts.forEach((part, index) => {
    const share = /** @type {number} */ (shares[index]);
    const tone = toneOr(part.tone, own);
    strip.push(`<div class="part t-${tone}" id="${idOf(place.numbering, part.key)}" style="${width(share)}"></div>`);
    const name = part.text === undefined ? "" : `${textHtml(part.text)} `;
    const value = element.kind === "Timeline" ? durationText(part.value) : String(part.value);
    const shared = element.kind === "Bar" ? "" : ` (${share.toFixed(1)} %)`;
    entries.push(entryHtml(part, tone, `${name}${value}${shared}`));
  });
  return holder(element, place, undefined, [
    '<div class="strip">',
    ...strip,
    '</div><div class="entries">',
    ...entries,
    "</div>",
  ]);
}

/**
 * A SlotBar: its slots, each in its own tone, else the bar's, then its empty slots, MANY of them at most, with the
 * count in words and an entry for each slot. Pure.
 * @param {SlotBarElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
export function slotBar(element, place) {
  const own = toneOr(element.tone, "neutral");
  const slots = element.slots ?? [];
  const empty = element.max - slots.length;
  const drawn = Math.min(empty, MANY);
  const cut = empty > MANY ? `, ${MANY} of the ${empty} empty slots drawn` : "";
  return holder(element, place, undefined, [
    '<div class="strip slots">',
    ...slots.map(
      (slot) => `<div class="part t-${toneOr(slot.tone, own)}" id="${idOf(place.numbering, slot.key)}"></div>`,
    ),
    '<div class="part none"></div>'.repeat(drawn),
    `</div><div>${said(`${slots.length} of ${element.max}${cut}`)}</div><div class="entries">`,
    ...slots.map((slot, index) =>
      entryHtml(
        slot,
        toneOr(slot.tone, own),
        slot.text === undefined ? `slot ${index + 1}` : textHtml(slot.text),
      ),
    ),
    "</div>",
  ]);
}

/**
 * A StatBar: its value as a part of its total, and both in words. Pure.
 * @param {StatBarElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
export function statBar(element, place) {
  const share = (element.value / element.total) * 100;
  return holder(element, place, undefined, [
    `<div class="strip"><div class="part t-${toneOr(element.tone, "neutral")}" style="${width(share)}"></div></div>`,
    `<div>${element.value} of ${element.total}</div>`,
  ]);
}

/**
 * A StepBar: a chevron for each step, with its text and its status in words. A status the page does not know is drawn
 * as todo, and its facts say so. Pure.
 * @param {StepBarElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
export function stepBar(element, place) {
  return holder(element, place, undefined, [
    '<div class="steps">',
    ...element.steps.map(({ key, text, status }) => {
      const drawn = nameOr(status, STEP_STATUSES, /** @type {StepStatus} */ ("todo"));
      const facts = [`key ${textHtml(key)}`];
      if (status !== undefined && status !== drawn) {
        facts.push(nameHtml(status, drawn));
      }
      const name = text === undefined ? "" : `${textHtml(text)} `;
      const words = `${name}${said(STATUS_WORDS[drawn])} ${factHtml(facts)}`;
      const id = idOf(place.numbering, key);
      return `<div class="step s-${drawn}" id="${id}" data-outline="step">${CHEVRON}${words}</div>`;
    }),
    "</div>",
  ]);
}
