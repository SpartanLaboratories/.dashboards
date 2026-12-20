// Holds the token document, contract/tokens/tokens.json, to its schema, to the boards' colour coding (the twelve
// system slots of claude-global/skills/dashboards/GUIDANCE.md, section 1, and the status-hue rule of that folder's
// system/scripts/palette.js, ported here) and to the names board-elements/1 uses.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createAjv, enumOf, readContractJson, readSchema, tokenProblems } from "./support.js";

/**
 * A tone of the token document.
 * @typedef {object} Tone
 * @property {string} name
 * @property {string} title
 * @property {string} light
 * @property {string} dark
 */
/**
 * A text role or a state of the token document.
 * @typedef {object} Named
 * @property {string} name
 * @property {string} title
 */
/**
 * The token document, as board-tokens/1 states it.
 * @typedef {object} TokenDocument
 * @property {string} schema
 * @property {readonly Tone[]} tones
 * @property {readonly Named[]} textRoles
 * @property {readonly Named[]} states
 */
/** @typedef {"light" | "dark"} Theme */

/** @type {readonly Theme[]} */
const THEMES = ["light", "dark"];

// The twelve system slots, in slot order, as the table of GUIDANCE.md section 1 has them: name, light, dark.
/** @type {readonly (readonly [string, string, string])[]} */
const SLOTS = [
  ["blue", "#2a78d6", "#3987e5"],
  ["purple", "#653184", "#8a44d8"],
  ["teal", "#0d7680", "#1f8089"],
  ["indigo", "#1d2660", "#b4bef5"],
  ["orchid", "#9656aa", "#a86fb8"],
  ["sky", "#1a9ec7", "#31b5f4"],
  ["harbour", "#203d4b", "#9ae2f4"],
  ["violet", "#7700c7", "#c790d0"],
  ["lagoon", "#008a81", "#11978e"],
  ["cobalt", "#7780f8", "#245eff"],
  ["iris", "#271ea9", "#8365bd"],
  ["fjord", "#09534e", "#00c7ba"],
];

// The share of the plain ink mixed into the surface that each ramp tone stands at, in per cent: the kinds of work's
// neutral pair, a dependency's locality and the test sets. A tone at 100 is the ink.
/** @type {readonly (readonly [string, number])[]} */
const SHARES = [
  ["work-other-a", 40],
  ["work-other-b", 100],
  ["locality-repository", 22],
  ["locality-organization", 45],
  ["locality-parent-organization", 70],
  ["locality-external", 100],
  ["test-set-gating", 20],
  ["test-set-component", 34],
  ["test-set-integration", 48],
  ["test-set-deterministic", 60],
  ["test-set-e2e", 70],
  ["test-set-nonfunctional", 80],
  ["test-set-uat", 100],
];

// The status-hue rule: the hues, in HSL degrees, a system colour may take, cyan through blue and indigo to purple,
// and the HSL saturation from which a colour counts as chromatic.
const ALLOWED_HUES = /** @type {const} */ ([175, 295]);
const STATUS_MIN_SATURATION = 0.15;

/**
 * The three sRGB channels of a six-digit colour, each 0 to 255.
 * @param {string} hex  a colour as #rrggbb
 * @returns {readonly [number, number, number]}
 */
function channels(hex) {
  /** @param {number} start */
  const channel = (start) => Number.parseInt(hex.slice(start, start + 2), 16);
  return [channel(1), channel(3), channel(5)];
}

/**
 * A colour's hue, 0 to 360, saturation, 0 to 1, and lightness, 0 to 1.
 * @param {readonly [number, number, number]} rgb
 * @returns {readonly [number, number, number]}
 */
function hsl(rgb) {
  const r = rgb[0] / 255;
  const g = rgb[1] / 255;
  const b = rgb[2] / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  const spread = max - min;
  const saturation = spread === 0 ? 0 : spread / (1 - Math.abs(2 * lightness - 1));
  let hue = 0;
  if (spread !== 0) {
    hue = max === r ? ((g - b) / spread) % 6 : max === g ? (b - r) / spread + 2 : (r - g) / spread + 4;
    hue *= 60;
    if (hue < 0) {
      hue += 360;
    }
  }
  return [hue, saturation, lightness];
}

/**
 * Whether a colour is in a status spectrum: chromatic, with its hue outside the hues a system colour may take.
 * @param {string} hex  a colour as #rrggbb
 * @returns {string | null}  null when it is not, or a short reason
 */
function inStatusHue(hex) {
  const [hue, saturation] = hsl(channels(hex));
  if (saturation < STATUS_MIN_SATURATION) {
    return null;
  }
  if (hue >= ALLOWED_HUES[0] && hue < ALLOWED_HUES[1]) {
    return null;
  }
  const name =
    hue < 15 || hue >= 330
      ? "red"
      : hue >= 295
        ? "pink / magenta"
        : hue < 45
          ? "orange / amber"
          : hue < 70
            ? "yellow"
            : "green";
  return `hue ${Math.round(hue)}° (${name})`;
}

/**
 * WCAG's contrast ratio of two colours, 1 to 21.
 * @param {string} a  a colour as #rrggbb
 * @param {string} b  a colour as #rrggbb
 * @returns {number}
 */
function contrastRatio(a, b) {
  /** @param {string} hex */
  const luminance = (hex) => {
    // Each channel is made linear as sRGB defines it, then weighted as the eye reads it.
    const [r, g, bl] = channels(hex).map((channel) => {
      const part = channel / 255;
      return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (bl ?? 0);
  };
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/**
 * A share of the ink mixed into the surface in sRGB: each channel (ink x share + surface x (100 - share)) / 100,
 * over the channels' whole values, rounded to the nearest whole and a half up.
 * @param {string} ink  a colour as #rrggbb
 * @param {string} surface  a colour as #rrggbb
 * @param {number} share  the ink's share, in per cent
 * @returns {string}  the mix as #rrggbb
 */
function mix(ink, surface, share) {
  const from = channels(ink);
  const into = channels(surface);
  // The sum stays a whole number until the division, so that a channel that lands on a half rounds up on every
  // runtime: adding 50 before the whole division by 100 rounds a half up.
  const mixed = from.map((channel, index) =>
    Math.floor((channel * share + (into[index] ?? 0) * (100 - share) + 50) / 100),
  );
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

const tokensSchema = readSchema("board-tokens");
const elementsSchema = readSchema("board-elements");
const document = readContractJson("tokens/tokens.json");
// The cases below read the document in the shape board-tokens/1 states, which the first case holds it to.
const tokens = /** @type {TokenDocument} */ (document);

/**
 * A tone of the document's, by its name.
 * @param {string} name
 * @returns {Tone}
 */
function tone(name) {
  const found = tokens.tones.find((entry) => entry.name === name);
  assert.ok(found !== undefined, `contract/tokens/tokens.json holds no tone named ${name}`);
  return found;
}

describe("contract/tokens/tokens.json", () => {
  it("tokens.json is a valid board-tokens/1 document and holds each name once", () => {
    const ajv = createAjv();
    const validate = ajv.compile(tokensSchema);
    assert.equal(
      validate(document),
      true,
      `contract/tokens/tokens.json is a valid board-tokens/1 document, and the validator finds: ` +
        ajv.errorsText(validate.errors ?? []),
    );
    const problems = tokenProblems(document, {
      tones: enumOf(tokensSchema, "toneName"),
      textRoles: enumOf(tokensSchema, "textRoleName"),
      states: enumOf(tokensSchema, "stateName"),
    });
    assert.deepEqual(
      problems,
      [],
      "contract/tokens/tokens.json holds each tone, text role and state name of the major once, and it has: " +
        problems.map((problem) => `${problem.rule} at "${problem.at}": ${problem.message}`).join("; "),
    );
  });

  it("the twelve system slots stand at GUIDANCE.md's values, light and dark, under their names", () => {
    SLOTS.forEach(([title, light, dark], index) => {
      const slot = tone(`system-${index + 1}`);
      assert.deepEqual(
        { title: slot.title, light: slot.light, dark: slot.dark },
        { title, light, dark },
        `system-${index + 1} is the slot ${title}, ${light} in the light theme and ${dark} in the dark one`,
      );
    });
  });

  it("no system slot is in a status spectrum", () => {
    /** @type {string[]} */
    const faults = [];
    SLOTS.forEach((_, index) => {
      const slot = tone(`system-${index + 1}`);
      for (const theme of THEMES) {
        const reason = inStatusHue(slot[theme]);
        if (reason !== null) {
          faults.push(`${slot.name}, ${theme}, ${slot[theme]}: ${reason}`);
        }
      }
    });
    assert.deepEqual(
      faults,
      [],
      "a system colour stays out of the status spectra: chromatic, its hue is from 175° up to 295°; and the " +
        `document has: ${faults.join("; ")}`,
    );
  });

  it("each system slot is at least 3:1 against its theme's surface", () => {
    const surface = tone("surface");
    /** @type {string[]} */
    const faults = [];
    SLOTS.forEach((_, index) => {
      const slot = tone(`system-${index + 1}`);
      for (const theme of THEMES) {
        const ratio = contrastRatio(slot[theme], surface[theme]);
        if (ratio < 3) {
          faults.push(`${slot.name}, ${theme}: ${ratio.toFixed(2)}:1 against ${surface[theme]}`);
        }
      }
    });
    assert.deepEqual(
      faults,
      [],
      `each system slot is at least 3:1 against the Card surface of its theme, and the document has: ` +
        faults.join("; "),
    );
  });

  it("board-elements/1 names the tones, text roles and states the token sets hold, in the same order", () => {
    /** @type {readonly (readonly [string, string, string, readonly Named[]])[]} */
    const sets = [
      ["tones", "tone", "toneName", tokens.tones],
      ["text roles", "textRole", "textRoleName", tokens.textRoles],
      ["states", "state", "stateName", tokens.states],
    ];
    for (const [what, inElements, inTokens, entries] of sets) {
      const held = entries.map((entry) => entry.name);
      assert.deepEqual(
        enumOf(tokensSchema, inTokens),
        held,
        `board-tokens/1's ${inTokens} lists the ${what} the token document holds, in its order`,
      );
      assert.deepEqual(
        enumOf(elementsSchema, inElements),
        held,
        `board-elements/1's ${inElements} lists the ${what} the token document holds, in its order`,
      );
    }
  });

  it("the ramps are the plain ink mixed into the surface at their shares", () => {
    const plain = tone("plain");
    const surface = tone("surface");
    /** @type {string[]} */
    const faults = [];
    for (const [name, share] of SHARES) {
      const step = tone(name);
      for (const theme of THEMES) {
        const expected = mix(plain[theme], surface[theme], share);
        if (step[theme] !== expected) {
          faults.push(`${name}, ${theme}: ${step[theme]}, not ${expected}, ${share} % of ${plain[theme]}`);
        }
      }
    }
    assert.deepEqual(
      faults,
      [],
      "each ramp tone is its share of the document's plain ink mixed into its surface, per theme, a half rounded " +
        `up, and the document has: ${faults.join("; ")}`,
    );
  });
});
