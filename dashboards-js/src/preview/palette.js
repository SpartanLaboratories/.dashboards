// The colours of the tones, as the package's own copy: what the contract's token sets give each tone for a light and a
// dark theme. The package reaches nothing under contract/ when it runs, so a gating test holds this copy equal to the
// file. Every value is frozen and shared.

/** @import { Tone } from "../elements/types.js" */

/**
 * A tone's name and its colour in each theme, each as # and six hexadecimal digits.
 * @typedef {{ readonly name: Tone; readonly light: string; readonly dark: string }} ToneColours
 */

/**
 * The 43 tones with their colours, in the order of contract/tokens/tokens.json. The list and each entry are frozen.
 * @type {readonly ToneColours[]}
 */
export const TONE_COLOURS = Object.freeze([
  Object.freeze({ name: "system-1", light: "#2a78d6", dark: "#3987e5" }),
  Object.freeze({ name: "system-2", light: "#653184", dark: "#8a44d8" }),
  Object.freeze({ name: "system-3", light: "#0d7680", dark: "#1f8089" }),
  Object.freeze({ name: "system-4", light: "#1d2660", dark: "#b4bef5" }),
  Object.freeze({ name: "system-5", light: "#9656aa", dark: "#a86fb8" }),
  Object.freeze({ name: "system-6", light: "#1a9ec7", dark: "#31b5f4" }),
  Object.freeze({ name: "system-7", light: "#203d4b", dark: "#9ae2f4" }),
  Object.freeze({ name: "system-8", light: "#7700c7", dark: "#c790d0" }),
  Object.freeze({ name: "system-9", light: "#008a81", dark: "#11978e" }),
  Object.freeze({ name: "system-10", light: "#7780f8", dark: "#245eff" }),
  Object.freeze({ name: "system-11", light: "#271ea9", dark: "#8365bd" }),
  Object.freeze({ name: "system-12", light: "#09534e", dark: "#00c7ba" }),
  Object.freeze({ name: "plain", light: "#0e1420", dark: "#eef1f6" }),
  Object.freeze({ name: "neutral", light: "#7d879a", dark: "#8a93a5" }),
  Object.freeze({ name: "strong-neutral", light: "#4a5468", dark: "#b8c0ce" }),
  Object.freeze({ name: "good", light: "#0ca30c", dark: "#0ca30c" }),
  Object.freeze({ name: "warning", light: "#fab219", dark: "#fab219" }),
  Object.freeze({ name: "serious", light: "#ec835a", dark: "#ec835a" }),
  Object.freeze({ name: "critical", light: "#d03b3b", dark: "#d03b3b" }),
  Object.freeze({ name: "accent", light: "#6d47e0", dark: "#a58bff" }),
  Object.freeze({ name: "work-planning-a", light: "#5596de", dark: "#3a7fd0" }),
  Object.freeze({ name: "work-planning-b", light: "#1d5cab", dark: "#80b6f0" }),
  Object.freeze({ name: "work-build-a", light: "#1f9294", dark: "#1a8a8c" }),
  Object.freeze({ name: "work-build-b", light: "#0c5c61", dark: "#4cc4c2" }),
  Object.freeze({ name: "work-checking-a", light: "#b67ad0", dark: "#a35cbd" }),
  Object.freeze({ name: "work-checking-b", light: "#84409f", dark: "#d095e6" }),
  Object.freeze({ name: "work-landing-a", light: "#2e3d99", dark: "#b8c4fa" }),
  Object.freeze({ name: "work-landing-b", light: "#1d2870", dark: "#d4dcfd" }),
  Object.freeze({ name: "work-other-a", light: "#9d9fa5", dark: "#6d7179" }),
  Object.freeze({ name: "work-other-b", light: "#0e1420", dark: "#eef1f6" }),
  Object.freeze({ name: "locality-repository", light: "#c8c9cc", dark: "#464b53" }),
  Object.freeze({ name: "locality-organization", light: "#91949a", dark: "#787c83" }),
  Object.freeze({ name: "locality-parent-organization", light: "#555a62", dark: "#aeb1b7" }),
  Object.freeze({ name: "locality-external", light: "#0e1420", dark: "#eef1f6" }),
  Object.freeze({ name: "test-set-gating", light: "#ccced1", dark: "#42474f" }),
  Object.freeze({ name: "test-set-component", light: "#abadb2", dark: "#60646c" }),
  Object.freeze({ name: "test-set-integration", light: "#8a8d93", dark: "#7e8289" }),
  Object.freeze({ name: "test-set-deterministic", light: "#6d7178", dark: "#989ca2" }),
  Object.freeze({ name: "test-set-e2e", light: "#555a62", dark: "#aeb1b7" }),
  Object.freeze({ name: "test-set-nonfunctional", light: "#3e424c", dark: "#c3c6cc" }),
  Object.freeze({ name: "test-set-uat", light: "#0e1420", dark: "#eef1f6" }),
  Object.freeze({ name: "background", light: "#f3f5f8", dark: "#10141b" }),
  Object.freeze({ name: "surface", light: "#fcfcfd", dark: "#171c25" }),
]);
