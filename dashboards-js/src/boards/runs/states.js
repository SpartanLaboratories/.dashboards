// The states the boards of runs show, each with its glyph, its word and its tone: of a Row, of a Quality Review, of a
// dependency and its locality, of what a Row does to the issues it holds up, of an impact and of a run's Rows as built;
// and what the data of an issue says of each. Every table is frozen, its entries in the order a Legend lists them, and
// every function here is pure.
import { issueIdentity } from "../links.js";
import { findingsOf } from "../names.js";
import { knownFirst } from "../reading.js";

/** @import { Tone } from "../../elements/types.js" */
/** @import { Blocked, Counts, Dependency, Review, Row, System } from "./types.js" */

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
 * A frozen table of states.
 * @template {string} K
 * @param {Readonly<Record<K, Look>>} looks
 * @returns {Readonly<Record<K, Look>>}
 */
function table(looks) {
  Object.values(looks).forEach(Object.freeze);
  return Object.freeze(looks);
}

/** The states of a Row. */
export const ROW_STATES = table({
  landed: { glyph: "✓", word: "landed", tone: "good" },
  complete: { glyph: "☑", word: "complete · not merged", tone: "good" },
  building: { glyph: "●", word: "building", tone: "neutral" },
  planning: { glyph: "●", word: "planning", tone: "neutral" },
  halted: { glyph: "⏸", word: "waiting on you", tone: "warning" },
  escalated: { glyph: "⇧", word: "escalated", tone: "serious" },
  abandoned: { glyph: "✕", word: "cancelled", tone: "critical" },
  next: { glyph: "→", word: "next · not started", tone: "neutral", planned: true },
  "not-started": { glyph: "…", word: "not started", tone: "neutral", planned: true },
  "in-progress": {
    glyph: "▸",
    word: "in progress",
    tone: "neutral",
    meaning: "no board: a branch or an open pull request refers to it",
  },
  merged: {
    glyph: "✓",
    word: "merged · awaiting close",
    tone: "good",
    meaning: "no board: its pull request merged, the issue still open",
  },
  "not-planned": {
    glyph: "⊖",
    word: "closed · not planned",
    tone: "neutral",
    meaning: "no board: closed on the tracker as not planned",
  },
  duplicate: {
    glyph: "⊜",
    word: "closed · duplicate",
    tone: "neutral",
    meaning: "no board: closed on the tracker as a duplicate of another issue",
  },
  closed: {
    glyph: "✓",
    word: "closed",
    tone: "good",
    meaning: "a tracking issue closed with every sub-issue of it closed: no merge of its own",
  },
  "no-board": { glyph: "–", word: "no board", tone: "neutral", planned: true },
});
/** @typedef {keyof typeof ROW_STATES} RowState */

/** The verdicts of a Quality Review. */
export const VERDICTS = table({
  approved: { glyph: "✓", word: "approved", tone: "good" },
  "changes-requested": { glyph: "✕", word: "changes requested", tone: "critical" },
  running: { glyph: "…", word: "in progress", tone: "neutral", planned: true },
  none: { glyph: "–", word: "no verdict recorded", tone: "neutral" },
});
/** @typedef {keyof typeof VERDICTS} Verdict */

/** What stands beside a review whose findings are fixed with no additional review, by whether they are fixed yet. */
export const IN_PLACE = Object.freeze({
  fixed: Object.freeze({
    words: "✎ fixed in place · no additional review",
    meaning: "the findings were fixed on the spot, and no additional review ran",
  }),
  fixing: Object.freeze({
    words: "✎ fixing in place · no additional review",
    meaning: "the findings are being fixed on the spot; no additional review will run",
  }),
});

/** The build states of a dependency. */
export const BUILDS = table({
  blocking: { glyph: "⊘", word: "blocking", tone: "warning", meaning: "its code is not merged yet" },
  clear: { glyph: "✓", word: "clear", tone: "good", meaning: "its code is merged" },
  "pre-built": {
    glyph: "◼",
    word: "pre-built",
    tone: "neutral",
    meaning: "outside the plan, built before it started: the plan's outcome does not apply to it",
  },
  dropped: {
    glyph: "✕",
    word: "dropped",
    tone: "critical",
    meaning: "closed as not planned: its code will never arrive, and the plan needs another look",
  },
});

/** The localities of a dependency, from near to far. */
export const LOCALITIES = table({
  "local-repository": { glyph: "⌂", word: "repo", tone: "locality-repository", meaning: "this repository" },
  "local-organization": {
    glyph: "◇",
    word: "org",
    tone: "locality-organization",
    meaning: "another repository of this organization",
  },
  "local-parent-org": {
    glyph: "△",
    word: "parent org",
    tone: "locality-parent-organization",
    meaning: "a repository of the parent organization",
  },
  external: {
    glyph: "↗",
    word: "external",
    tone: "locality-external",
    meaning: "outside both organizations, named by its owner",
  },
});
/** @typedef {keyof typeof LOCALITIES} Locality */

/** What a Row does to an issue it holds up. */
export const HOLDS = table({
  blocks: {
    glyph: "⊘",
    word: "blocks",
    tone: "warning",
    meaning: "this issue is still open: it holds these issues up",
  },
  enables: { glyph: "→", word: "enables", tone: "good", meaning: "this issue is done: these issues can go ahead" },
});
/** @typedef {keyof typeof HOLDS} Hold */

/** The Pill of a next unit that something holds up. */
export const BLOCKED = Object.freeze({ glyph: "⊘", word: "blocked by", tone: /** @type {Tone} */ ("warning") });

/** How far an impact is reconciled with what was built. */
export const IMPACTS = table({
  planned: {
    glyph: "…",
    word: "impact planned",
    tone: "neutral",
    planned: true,
    meaning: "the plan's impact, nothing reconciled yet",
  },
  partial: {
    glyph: "◐",
    word: "impact partly reconciled",
    tone: "warning",
    meaning: "changes recorded as the work lands",
  },
  "as-built": { glyph: "✓", word: "impact as built", tone: "good", meaning: "reconciled with the build" },
});
/** @typedef {keyof typeof IMPACTS} Impact */

/** The as-built states of a run's Rows. */
export const AS_BUILT = table({
  "as-planned": { glyph: "✓", word: "as planned", tone: "good" },
  amended: { glyph: "+", word: "amended", tone: "warning" },
  deviated: { glyph: "≠", word: "deviated", tone: "serious" },
  dropped: { glyph: "✕", word: "dropped", tone: "critical" },
  landed: { glyph: "✓", word: "landed", tone: "good" },
  complete: { glyph: "☑", word: "complete", tone: "good" },
  "partially-built": { glyph: "◑", word: "partially built", tone: "plain" },
  "in-progress": { glyph: "▶", word: "in progress", tone: "accent" },
  deferred: { glyph: "→", word: "deferred", tone: "neutral", planned: true },
  pending: { glyph: "…", word: "pending", tone: "neutral", planned: true },
});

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
function known(looks, name) {
  return name !== undefined && Object.hasOwn(looks, name) ? /** @type {K} */ (name) : undefined;
}
//endregion

//region Rows
/**
 * A Row's status.
 * @param {Row} row
 * @returns {RowState}  no-board for a status the board does not know, and for none
 */
export function rowStatus(row) {
  return known(ROW_STATES, row.status) ?? "no-board";
}

/**
 * The state a Row shows: its status, or closed for a landed issue that was closed with no merge of its own.
 * @param {Row} row
 * @returns {RowState}
 */
export function shownState(row) {
  const status = rowStatus(row);
  return status === "landed" && row.closed ? "closed" : status;
}

/**
 * The words for an issue the tracker has closed.
 * @param {string | undefined} state  its state on the tracker
 * @param {string | undefined} stateReason  why it was closed
 * @returns {string | undefined}  undefined for an issue that is not closed
 */
export function closedWord(state, stateReason) {
  if (state !== "CLOSED") {
    return undefined;
  }
  switch (stateReason) {
    case "NOT_PLANNED":
      return "closed · not planned";
    case "DUPLICATE":
      return "closed · duplicate";
    default:
      return "closed";
  }
}

/**
 * The words of a landed Row that was merged into its tracking issue's branch, while that issue has not landed.
 * @param {Row} row
 * @param {readonly Row[]} rows  the board's Rows, its parent among them where the board has one
 * @returns {string | undefined}  such as landed into feat/issue-10-vault; undefined for any other Row
 */
export function landedInto(row, rows) {
  const into = row.landed?.into;
  if (rowStatus(row) !== "landed" || into === undefined) {
    return undefined;
  }
  const parent = rows.find((other) => other !== row && other.issue === row.parent);
  return parent !== undefined && rowStatus(parent) === "landed" ? undefined : `landed into ${into}`;
}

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
//endregion

//region Quality Reviews
/**
 * A review's verdict as the board reads it.
 * @param {Row} row  the Row the review is of
 * @param {Review} review
 * @returns {Verdict}  none for a review left running on a Row that landed or was cancelled; running for a verdict that
 *   is left out or that the board does not know
 */
export function verdictOf(row, review) {
  const verdict = known(VERDICTS, review.verdict) ?? "running";
  const over = ["landed", "abandoned"].includes(rowStatus(row));
  return review.verdict === "running" && over ? "none" : verdict;
}

/**
 * What a review found, in words.
 * @param {Review} review
 * @returns {string | undefined}  its findings' line, or findings not recorded; undefined for a review recorded as
 *   running
 */
export function reviewWords(review) {
  return review.verdict === "running" ? undefined : findingsOf(review.findings, review.severity).line;
}

/**
 * The key of the words beside a review whose findings are fixed in place.
 * @param {Review} review
 * @returns {keyof typeof IN_PLACE | undefined}  undefined where they are not
 */
export function inPlaceOf(review) {
  if (review.inPlace === undefined) {
    return undefined;
  }
  return review.inPlace === "fixing" ? "fixing" : "fixed";
}

/**
 * The reviews a Row shows: those its board records and, where it records none running and has not approved, the one the
 * Row's step says is running now, or the last one marked as fixed in place.
 * @param {Row} row
 * @returns {readonly Review[]}  the Row's own list where neither is due
 */
export function reviewsShown(row) {
  const { qa, qaMax = 0, step } = row;
  const last = qa.at(-1);
  if (qa.some(({ verdict }) => verdict === "running") || last?.verdict === "approved") {
    return qa;
  }
  if (step === "qa") {
    const pass = qa.reduce((highest, review) => Math.max(highest, review.pass), 0) + 1;
    if (qaMax === 0 || pass <= qaMax) {
      return Object.freeze([...qa, Object.freeze({ pass, verdict: "running", findings: [], severity: [] })]);
    }
  }
  if (last?.verdict === "changes-requested" && last.route === "on-the-spot" && last.inPlace === undefined) {
    const inPlace = step === "remediation" ? "fixing" : "fixed";
    return Object.freeze([...qa.slice(0, -1), Object.freeze({ ...last, inPlace })]);
  }
  return qa;
}
//endregion

//region Dependencies and impacts
/**
 * A dependency's build state.
 * @param {Dependency} dependency
 * @returns {keyof typeof BUILDS | undefined}  undefined where none is recorded, or one the board does not know
 */
export function buildOf(dependency) {
  return known(BUILDS, dependency.build);
}

/**
 * A dependency's locality: the one recorded, or, where none is, the one its repository gives. The data writes an
 * external one as external, or as external-<name> with whose it is, such as external-example.
 * @param {Dependency} dependency
 * @param {string} repo  the board's own repository
 * @returns {{ readonly key: Locality; readonly name?: string } | undefined}  key, the locality, and name, the <name>
 *   of an external one that has it; undefined where no locality fits
 */
export function localityOf(dependency, repo) {
  const { issue, locality } = dependency;
  if (locality === undefined) {
    // The identity of an issue of the board's own repository is its number alone. Of any other, the owner decides.
    if (issueIdentity(issue, dependency.repo, repo).startsWith("#")) {
      return { key: "local-repository" };
    }
    return dependency.repo?.split("/")[0] === repo.split("/")[0] ? { key: "local-organization" } : undefined;
  }
  const external = "external-";
  if (locality?.startsWith(external)) {
    const name = locality.slice(external.length);
    return name === "" ? { key: "external" } : { key: "external", name };
  }
  const key = known(LOCALITIES, locality ?? undefined);
  return key === undefined ? undefined : { key };
}

/**
 * What a Row does to an issue it holds up: what the data records, else enables once the Row is done and blocks before.
 * @param {Blocked} blocked
 * @param {Row} row
 * @returns {Hold}
 */
export function holdOf(blocked, row) {
  return known(HOLDS, blocked.hold) ?? (row.state === "CLOSED" || rowStatus(row) === "landed" ? "enables" : "blocks");
}

/**
 * How far a Row's impact is reconciled.
 * @param {Row} row
 * @returns {Impact | undefined}  undefined where nothing is recorded, or a state the board does not know
 */
export function impactOf(row) {
  return known(IMPACTS, row.reconciliation?.state);
}
//endregion

//region As built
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
