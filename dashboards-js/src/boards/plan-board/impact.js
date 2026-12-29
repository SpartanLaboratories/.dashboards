// What the consequences of an issue's board come to, derived once for the displays that read them: the four sections
// with their titles and questions, each entry with its number, its name, its system and how compatible it is, the
// release with its words, whether no version moves, how far the consequences are reconciled with what was built, the
// changes from the plan's that are drawn, and the consequences of each unit. A name no table knows is read as its
// field left out, but for a downstream effect, which then is one that is not none. Every function here is pure.
import { known } from "../looks.js";
import { titleWords } from "../parts.js";
import { systemOf } from "../systems.js";
import { eachOnce, isLandedState, rowState } from "./standing.js";

/** @import * as Model from "./types.js" */
/** @typedef {keyof Model.Weighed["sections"]} Section  a section of the consequences, by its name */

//region The sections
/**
 * The four sections of the consequences, in the order they are drawn, each with its title and the question it answers.
 * @type {Readonly<Record<Section, { readonly title: string; readonly question: string }>>}
 */
export const SECTIONS = Object.freeze({
  downstream: Object.freeze({
    title: "Downstream effects",
    question: "Who or what downstream is affected: consumers, other systems and repositories, published artifacts.",
  }),
  adaptation: Object.freeze({
    title: "Adaptation requirements",
    question: "What a consumer or another system must change to adopt it.",
  }),
  api: Object.freeze({
    title: "API changes",
    question: "Public surface added, changed, deprecated or removed, with its stability tier where known.",
  }),
  conversion: Object.freeze({
    title: "Conversion steps",
    question: "The ordered migration steps a consumer follows.",
  }),
});

/** The sections' names, in their order. */
const SECTION_NAMES = /** @type {readonly Section[]} */ (Object.freeze(Object.keys(SECTIONS)));

// The address of an entry of the consequences: a section's name, a point, and the entry's place in the data's list
// from 0, in digits.
//language=RegExp
const ENTRY_ADDRESS = /^(downstream|adaptation|api|conversion)\.([0-9]+)$/u;

/**
 * The entry of the consequences an address names: <section>.<n>, the entry's place in the data's list counted from 0.
 * @param {string | undefined} address  as the data writes it; white space at its ends is passed over
 * @param {Pick<Model.Weighed, "sections">} weighed
 * @returns {Model.WeighedEntry | undefined}  undefined for no address, for one of another form and for one that leads
 *   to no entry
 */
export function entryNamed(address, weighed) {
  const [, section, place] = ENTRY_ADDRESS.exec(address?.trim() ?? "") ?? [];
  const name = known(SECTIONS, section);
  return name === undefined ? undefined : weighed.sections[name][Number(place)];
}

/**
 * The board's system of an entry of the consequences.
 * @param {Model.Effect} entry
 * @param {Model.PlanBoard} model
 * @returns {Model.PlanSystem | undefined}  undefined for an entry that names none, and for a slug no system has
 */
export function systemOfEntry(entry, model) {
  return systemOf(model, entry.system);
}
//endregion

//region Compatibility
/** How compatible an entry is, the least first. */
const COMPATIBILITIES = /** @type {readonly Model.Compatibility[]} */ (
  Object.freeze(["compatible", "notable", "breaking"])
);

/**
 * How compatible an entry is by what it is, before what the data says of it: a downstream entry is breaking by the
 * effect breaking and notable by a change of behaviour; an API entry breaking by a removal, notable by a deprecation
 * and by a change; an adaptation notable where it is required; and any other compatible. A removal is compatible
 * where the release is unreleased or names a first release, whether its bump is known or not, since no released
 * version had the surface; not where nothing was published, nor where the release rides another.
 * @param {Section} section
 * @param {Model.Party & Model.Adaptation & Model.ApiChange} entry  an entry of the section
 * @param {Model.Release | undefined} release  the release the consequences ask for, as the data gives it
 * @returns {Model.Compatibility}
 */
export function compatFloor(section, entry, release) {
  if (section === "downstream") {
    const notable = entry.effect === "behaviour" ? "notable" : "compatible";
    return entry.effect === "breaking" ? "breaking" : notable;
  }
  if (section === "adaptation") {
    return entry.need === "required" ? "notable" : "compatible";
  }
  if (section === "api" && entry.change === "removed") {
    const neverReleased = release !== undefined && (release.unreleased || release.first !== undefined);
    return neverReleased ? "compatible" : "breaking";
  }
  return section === "api" && (entry.change === "deprecated" || entry.change === "changed") ? "notable" : "compatible";
}

/**
 * How compatible an entry is: the higher of what it is and what the data says of it, which raises it and never lowers
 * it.
 * @param {Model.Compatibility} floor  what it is
 * @param {string | undefined} compat  what the data says of it; a word that is none of the three says nothing
 * @returns {Model.Compatibility}
 */
export function compatOf(floor, compat) {
  const said = COMPATIBILITIES.find((name) => name === compat) ?? "compatible";
  return COMPATIBILITIES.indexOf(said) > COMPATIBILITIES.indexOf(floor) ? said : floor;
}
//endregion

//region The release
/** How a version moves, each with its words. */
const BUMPS = Object.freeze({
  none: "no version moves",
  fix: "fix · a bugfix release",
  feat: "feat · a feature release",
  major: "major · a breaking release",
});

/**
 * The release of some consequences, where the board knows its bump.
 * @param {Model.Release | undefined} release
 * @returns {Model.KnownRelease | undefined}  undefined for no release, and for one whose bump no table knows
 */
export function knownRelease(release) {
  const bump = known(BUMPS, release?.bump);
  return release === undefined || bump === undefined ? undefined : Object.freeze({ ...release, bump });
}

/**
 * A release in words, its parts joined by " · ". With a first release: the bump's words, left out where no version
 * moves, then the first release, and nothing else. Without one: the bump's words; that it is new and unreleased; that
 * nothing is published; and the release it rides, which stands in place of its version, else its version.
 * @param {Model.Weighed["release"]} release
 * @param {boolean} short  whether a new, unreleased one says so in two words
 * @returns {string | undefined}  undefined for no release
 */
export function releaseWords(release, short) {
  if (release === undefined) {
    return undefined;
  }
  const { bump, first, nothingPublished, rides, unreleased, version } = release;
  if (first !== undefined) {
    return [...(bump === "none" ? [] : [BUMPS[bump]]), `first release, ${first}`].join(" · ");
  }
  const fresh = short ? "new, unreleased" : "new, unreleased: its first release is its own";
  return [
    BUMPS[bump],
    ...(unreleased ? [fresh] : []),
    ...(nothingPublished ? ["nothing published"] : []),
    ...(rides === undefined ? [] : [`rides ${rides}, unreleased`]),
    ...(rides === undefined && version !== undefined ? [version] : []),
  ].join(" · ");
}
//endregion

//region What the consequences come to
/**
 * The entries of one section as they are drawn: each goes by the name its data gives, by Entry and its number where
 * the data gives none, and by Step and its number where it is a step of the conversion, which has no system.
 * @param {Section} section
 * @param {Model.PlanBoard} model
 * @param {Model.Impact} impact
 * @returns {readonly Model.WeighedEntry[]}
 */
function entriesOf(section, model, impact) {
  /** @type {readonly (Model.Party & Model.Adaptation & Model.ApiChange)[]} */
  const entries = impact[section];
  return Object.freeze(
    entries.map((entry, index) => {
      const n = index + 1;
      const named = section === "conversion" ? `Step ${n}` : titleWords(entry.who ?? entry.surface);
      const system = section === "conversion" ? undefined : systemOfEntry(entry, model);
      return Object.freeze({
        section,
        n,
        name: named ?? `Entry ${n}`,
        entry,
        compat: compatOf(compatFloor(section, entry, impact.release), entry.compat),
        ...(system === undefined ? {} : { system }),
      });
    }),
  );
}

/**
 * Whether no version moves because nobody downstream would see a difference: on a board that is no tracking board,
 * with a release that moves none and names no first one, where every downstream entry has the effect none or states
 * none, no API entry stands and no adaptation is required.
 * @param {Model.PlanBoard} model
 * @param {Model.Impact} impact
 * @param {Model.KnownRelease | undefined} release
 * @returns {boolean}
 */
function movesNothing(model, impact, release) {
  return (
    !model.tracking &&
    release?.bump === "none" &&
    release.first === undefined &&
    impact.downstream.every(({ effect }) => effect === undefined || effect === "none") &&
    impact.api.length === 0 &&
    impact.adaptation.every(({ need }) => need !== "required")
  );
}

/**
 * How far the consequences are reconciled with what was built: as built by the data's word alone; else partly, where
 * a change is recorded, a recorded "no change" among them, or a unit has landed since the board began; else planned.
 * @param {Model.Impact} impact
 * @param {Model.Standing} standing
 * @param {Model.UnitChain | undefined} chain
 * @returns {Model.Reconciliation}
 */
function reconciliationOf(impact, standing, chain) {
  const counted = chain?.counted ?? [];
  const since = counted.filter((row) => isLandedState(rowState(row, standing)) && row.unit?.prior !== "landed");
  const { changes } = impact;
  const partial = changes.length > 0 || since.length > 0 ? "partial" : "planned";
  return Object.freeze({
    state: impact.reconciled ? "as-built" : partial,
    landed: chain?.landed ?? 0,
    total: chain?.total ?? 0,
    unchanged: Object.freeze(counted.filter((row) => changes.some(({ none, unit }) => none && unit === row.id))),
    missing: Object.freeze(since.filter((row) => !changes.some(({ unit }) => unit === row.id))),
  });
}

/**
 * What a board's consequences come to. A change that says that nothing changed, or that says nothing, is left out,
 * its number counted all the same; so are a unit's consequences that name no unit of the board, and of two of one unit
 * the first stands.
 * @param {Model.PlanBoard} model
 * @param {Model.Standing} standing
 * @param {Model.UnitChain} [chain]  the units of a tracking board
 * @returns {Model.Weighed | undefined}  undefined where the board records no consequences
 */
export function weighedOf(model, standing, chain) {
  const { impact, rows } = model;
  if (impact === undefined) {
    return undefined;
  }
  const release = knownRelease(impact.release);
  const [downstream = [], adaptation = [], api = [], conversion = []] = SECTION_NAMES.map((section) =>
    entriesOf(section, model, impact),
  );
  const sections = Object.freeze({ downstream, adaptation, api, conversion });
  const units = new Map(rows.flatMap((row) => (row.unit === undefined ? [] : [[row.id, row]])));
  const changes = impact.changes.flatMap((change, index) => {
    const { none, what, why, when, ref } = change;
    if (none || (what ?? why ?? when ?? ref) === undefined) {
      return [];
    }
    const entry = entryNamed(change.entry, { sections });
    const row = change.unit === undefined ? undefined : units.get(change.unit);
    const system = systemOf(model, change.system) ?? entry?.system;
    return [
      Object.freeze({
        n: index + 1,
        change,
        ...(entry === undefined ? {} : { entry }),
        ...(row === undefined ? {} : { row }),
        ...(system === undefined ? {} : { system }),
      }),
    ];
  });
  const ofUnits = eachOnce(
    impact.units.filter(({ unit }) => unit !== undefined && units.has(unit)),
    ({ unit }) => unit,
  );
  return Object.freeze({
    impact,
    ...(release === undefined ? {} : { release }),
    movesNothing: movesNothing(model, impact, release),
    sections,
    reconciliation: reconciliationOf(impact, standing, chain),
    changes: Object.freeze(changes),
    units: new Map(ofUnits.map((entry) => [entry.unit ?? "", entry])),
  });
}
//endregion
