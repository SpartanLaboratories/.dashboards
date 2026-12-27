// What waits on what, as every board shows it: a dependency's build state and its locality, what an issue does to those
// it holds up, the lines of both, and their entries in a Legend. An entry names an issue, or a unit that has none yet.
// Every table is frozen, its entries in the order a Legend lists them, and every function here is pure.
import { DualStatePill, Tag, Text } from "../elements/elements.js";
import { issueIdentity } from "./links.js";
import { known, namesOf, pillOf, stateEntry, table } from "./looks.js";
import { captionOf, issueChip, legendEntry, lineOf } from "./parts.js";
import { joined } from "./words.js";

/** @import { BoardElement, GroupElement, Tone } from "../elements/types.js" */
/** @import { Place } from "./parts.js" */
/** @import { Blocked, Dependency, Named } from "./types.js" */

//region Tables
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
//endregion

//region What the data says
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
    if (issueIdentity(issue ?? 0, dependency.repo, repo).startsWith("#")) {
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
 * The identity of an issue or a unit among the entries of a board, which its elements' keys hold.
 * @param {Named} args  what names it, which gives issue, repo, unit and slug
 * @param {string} own  the board's own repository
 * @returns {string}  an issue's identity; unit-<n> for a unit with no issue, or slug-<slug> for one with no number
 */
export function identityIn({ issue, repo, unit, slug }, own) {
  if (issue !== undefined) {
    return issueIdentity(issue, repo, own);
  }
  return unit === undefined ? `slug-${slug}` : `unit-${unit}`;
}
//endregion

//region Lines
/**
 * What an issue or a unit is called where it is drawn: an issue by its Chip, a unit that has none by its slug or by its
 * number among the units.
 * @param {string} key
 * @param {Named} args  what names it, which gives issue, repo, slug and unit
 * @param {Place} place
 * @returns {BoardElement}
 */
export function nameOf(key, { issue, repo, slug, unit }, place) {
  return issue === undefined
    ? Text({ key, text: slug ?? `unit ${unit}` })
    : issueChip(key, issue, repo, place);
}

/**
 * What holds something up, each by its name.
 * @param {string} key  the key each one's identity follows
 * @param {readonly Named[]} blockers
 * @param {Place} place
 * @returns {readonly BoardElement[]}
 */
export function blockersOf(key, blockers, place) {
  return blockers.map((blocker) => nameOf(`${key}/${identityIn(blocker, place.repo)}`, blocker, place));
}

/**
 * The words of a dependency's locality.
 * @param {NonNullable<ReturnType<typeof localityOf>>} args  the locality, which gives key and name
 * @returns {string}
 */
function localityWord({ key, name }) {
  return joined([LOCALITIES[key].word, name]);
}

/**
 * The state of a dependency: its build state, its locality, or both.
 * @param {string} key
 * @param {Dependency} dependency
 * @param {string} repo  the board's own repository
 * @returns {BoardElement | undefined}  undefined where neither is known
 */
export function dependencyState(key, dependency, repo) {
  const build = buildOf(dependency);
  const locality = localityOf(dependency, repo);
  if (locality === undefined) {
    return build && pillOf(key, BUILDS[build]);
  }
  const { glyph, tone } = LOCALITIES[locality.key];
  const word = localityWord(locality);
  if (build === undefined) {
    return Tag({ key, tone, text: `${glyph} ${word}` });
  }
  const first = BUILDS[build];
  return DualStatePill({
    key,
    first: { text: first.word, glyph: first.glyph, tone: first.tone },
    second: { text: word, glyph, tone },
  });
}

/**
 * What an issue waits on, a line each, with its state and why it is so.
 * @param {string} key  the key each one's identity follows
 * @param {readonly Dependency[]} waitsOn
 * @param {Place} place
 * @returns {readonly (BoardElement | undefined)[]}
 */
export function waitsOnLines(key, waitsOn, place) {
  return waitsOn.map((dependency) => {
    const { state, stateReason, via, why } = dependency;
    const line = `${key}/${identityIn(dependency, place.repo)}`;
    const closed = closedWord(state, stateReason);
    // The word closed beside a clear dependency says nothing its state does not.
    const said = closed === "closed" && buildOf(dependency) === "clear" ? undefined : closed;
    return lineOf(line, [
      nameOf(`${line}/number`, dependency, place),
      dependencyState(`${line}/state`, dependency, place.repo),
      captionOf(`${line}/why`, why ?? (via === undefined ? undefined : `a duplicate: the state of ${via}`)),
      captionOf(`${line}/closed`, said),
    ]);
  });
}

/**
 * What an issue holds up or lets go ahead, a line each.
 * @param {string} key  the key each one's identity follows
 * @param {readonly Blocked[]} blocks
 * @param {(blocked: Blocked) => Hold} holdOf  what the issue does to each
 * @param {Place} place
 * @returns {readonly (BoardElement | undefined)[]}
 */
export function blocksLines(key, blocks, holdOf, place) {
  return blocks.map((blocked) => {
    const line = `${key}/${identityIn(blocked, place.repo)}`;
    return lineOf(line, [
      nameOf(`${line}/number`, blocked, place),
      pillOf(`${line}/hold`, HOLDS[holdOf(blocked)]),
      captionOf(`${line}/closed`, closedWord(blocked.state, blocked.stateReason)),
    ]);
  });
}
//endregion

//region Legends
/**
 * The entries of a Legend for the dependencies drawn.
 * @param {string} key  the Legend's
 * @param {{
 *   readonly waitsOn: readonly Dependency[];
 *   readonly holds: ReadonlySet<Hold>;
 *   readonly blocked: boolean;
 * }} drawn  what is waited on, what is done to those held up, and whether the Pill of what blocks a next unit is drawn
 * @param {string} repo  the board's own repository
 * @returns {readonly GroupElement[]}
 */
export function dependencyEntries(key, { waitsOn, holds, blocked }, repo) {
  const builds = new Set(waitsOn.map(buildOf));
  const localities = new Set(waitsOn.map((dependency) => localityOf(dependency, repo)?.key));
  return [
    ...namesOf(BUILDS)
      .filter((build) => builds.has(build))
      .map((build) =>
        stateEntry(`${key}/build-${build}`, BUILDS[build], `a dependency's build state: ${BUILDS[build].meaning}`),
      ),
    ...namesOf(LOCALITIES)
      .filter((locality) => localities.has(locality))
      .map((locality) => {
        const look = LOCALITIES[locality];
        const word = locality === "external" ? "external · name" : look.word;
        return stateEntry(`${key}/locality-${locality}`, look, `a dependency's locality: ${look.meaning}`, word);
      }),
    ...(waitsOn.some(({ why }) => why !== undefined)
      ? [legendEntry(`${key}/why`, [], "a dependency with no build state or locality drawn: no rule fits")]
      : []),
    ...namesOf(HOLDS)
      .filter((hold) => holds.has(hold))
      .map((hold) => stateEntry(`${key}/hold-${hold}`, HOLDS[hold], HOLDS[hold].meaning)),
    ...(blocked
      ? [stateEntry(`${key}/blocked`, BLOCKED, "a blocker of the next unit has not landed", "blocked by #n")]
      : []),
  ];
}
//endregion
