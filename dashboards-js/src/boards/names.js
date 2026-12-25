// The names a board gives what its data holds by an id: a run's steps, its fix step by the route it took, a Quality
// Review by its number, a review's findings, and the kinds of work with their tones. An id the tables do not know is
// shown as it is, or read as the last kind of work, other. Every table is frozen, and every function here is pure.
import { knownFirst } from "./reading.js";
import { counted } from "./words.js";

/** @typedef {import("../elements/types.js").Tone} Tone */
/** @typedef {"planning" | "build" | "checking" | "landing" | "other"} WorkKind */

//region Steps
/**
 * The name of each step of a run, by its id. The fix step, remediation, is not among them: its name is its route's.
 * @type {Readonly<Record<string, string>>}
 */
export const STEP_NAMES = Object.freeze({
  sizing: "Sizing",
  interview: "Interview",
  research: "Research",
  architecture: "Architecture",
  "sub-issues": "Sub-issues",
  boards: "Boards",
  plan: "Plan",
  branch: "Branch",
  implementation: "Implementation",
  qa: "Quality Review",
  document: "Document",
  landing: "Landing",
  "state-boards": "State boards",
  merge: "Merge",
  landed: "Landed",
  halted: "Waiting on you",
  escalated: "Escalated",
  cancelled: "Cancelled",
});

/**
 * A step's name.
 * @param {string} step  the step's id
 * @param {string} [route]  the route its fixes took, which names the fix step: Resolution for one that plans again,
 *   Correction for every other and for none
 * @returns {string}  the id itself for a step no table names
 */
export function stepName(step, route) {
  if (step === "remediation") {
    return route === "re-plan-then-remediation" ? "Resolution" : "Correction";
  }
  return (Object.hasOwn(STEP_NAMES, step) ? STEP_NAMES[step] : undefined) ?? step;
}
//endregion

//region Quality Reviews
/**
 * A Quality Review's name.
 * @param {number} pass  its number
 * @returns {string}  such as Quality Review 2
 */
export function passName(pass) {
  return `Quality Review ${pass}`;
}

/** The kinds of finding a board knows, in the order it names them. */
export const FINDING_KINDS = Object.freeze(["documentation", "test", "code"]);
/** The severities of a finding a board knows, in the order it names them. */
export const FINDING_SEVERITIES = Object.freeze(["minor", "other"]);

/**
 * A review's findings in words: their count, then those of each severity, then those of each kind, a count of 0 left
 * out, the known names first.
 * @param {readonly (readonly [string, number])[]} findings  the findings of each kind
 * @param {readonly (readonly [string, number])[]} severity  the findings of each severity
 * @returns {{ readonly counted: boolean; readonly total: number; readonly line: string }}  frozen: whether any count
 *   was given, zeros among them; the total, the kinds' sum where it is over 0, else the severities'; and the line,
 *   such as 18 findings (2 minor, 16 other; 3 documentation, 15 code), or findings not recorded where none was given
 */
export function findingsOf(findings, severity) {
  if (findings.length === 0 && severity.length === 0) {
    return Object.freeze({ counted: false, total: 0, line: "findings not recorded" });
  }
  /** @param {readonly (readonly [string, number])[]} counts */
  const sum = (counts) => counts.reduce((total, [, count]) => total + count, 0);
  /**
   * @param {readonly (readonly [string, number])[]} counts
   * @param {readonly string[]} known
   */
  const words = (counts, known) => {
    const order = knownFirst(known);
    return counts
      .filter(([, count]) => count > 0)
      .toSorted(([first], [second]) => order(first, second))
      .map(([name, count]) => `${count} ${name}`)
      .join(", ");
  };
  const total = sum(findings) || sum(severity);
  const parts = [words(severity, FINDING_SEVERITIES), words(findings, FINDING_KINDS)].filter((part) => part !== "");
  const line = `${counted(total, "finding")}${parts.length === 0 ? "" : ` (${parts.join("; ")})`}`;
  return Object.freeze({ counted: true, total, line });
}
//endregion

//region Kinds of work
/** The kinds of work a visit to a step belongs to, in the order a board names them. */
export const WORK_KINDS = Object.freeze(
  /** @type {const} */ (["planning", "build", "checking", "landing", "other"]),
);

/**
 * The kind of work of a visit.
 * @param {string | undefined} family  the kind its data names
 * @returns {WorkKind}  other for a kind the board does not know, and for none
 */
export function workKind(family) {
  return WORK_KINDS.find((kind) => kind === family) ?? "other";
}

/**
 * The tone of a visit: its kind of work's, in the first of the kind's two shades under 50 and in the second from 50.
 * @param {string | undefined} family  the kind of work its data names
 * @param {number | undefined} shade  its step's shade, 50 where none is given
 * @returns {Tone}
 */
export function workTone(family, shade) {
  return `work-${workKind(family)}-${(shade ?? 50) < 50 ? "a" : "b"}`;
}

/**
 * The name of a kind of work in a sentence.
 * @param {WorkKind} kind
 * @returns {string}  building for build, else the kind's own
 */
export function workLabel(kind) {
  return kind === "build" ? "building" : kind;
}
//endregion
