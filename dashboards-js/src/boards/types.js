// The types that the boards of runs and the issue board share: the systems of a repository, what names an issue or a
// unit, what waits on what, a review, a tracking issue's units, a visit to a step and the record of a run. Types alone:
// the module exports no value. Every value of a model is frozen, and a repo stands only where it is another repository
// than the model's own.

/** @typedef {import("./reading.js").Moment} Moment */

/**
 * Names with their counts, the names the board knows first, in its order, then the others in the order of the names.
 * @typedef {readonly (readonly [string, number])[]} Counts
 */
/**
 * A system of a repository: slug, what names it in the data; name, its name in words; top, the name of the system it
 * is part of; slot, the place of its colour; and status, such as archived.
 * @typedef {{
 *   readonly slug: string;
 *   readonly name?: string;
 *   readonly top?: string;
 *   readonly slot?: number;
 *   readonly status?: string;
 * }} System
 */
/**
 * What names an issue, or a unit that has no issue yet: unit, its number among the units, and slug, its short
 * name.
 * @typedef {{
 *   readonly issue?: number;
 *   readonly repo?: string;
 *   readonly unit?: number;
 *   readonly slug?: string;
 * }} Named
 */
/**
 * What an issue or a unit waits on. locality is null where the data says that no locality fits, and absent where it is
 * left out and read from the repository.
 * @typedef {Named & {
 *   readonly state?: string;
 *   readonly stateReason?: string;
 *   readonly build?: string;
 *   readonly locality?: string | null;
 *   readonly via?: string;
 *   readonly why?: string;
 * }} Dependency
 */
/**
 * What an issue holds up, or lets go ahead.
 * @typedef {Named & {
 *   readonly state?: string;
 *   readonly stateReason?: string;
 *   readonly hold?: string;
 * }} Blocked
 */
/**
 * A Quality Review, by its number.
 * @typedef {{
 *   readonly pass: number;
 *   readonly verdict?: string;
 *   readonly route?: string;
 *   readonly inPlace?: string;
 *   readonly findings: Counts;
 *   readonly severity: Counts;
 * }} Review
 */
/**
 * The counts of a tracking issue's units, those at work and the one up next. total and landed leave out the units that
 * dropped, deferred and left count, left being those left for later; complete counts those built and approved that are
 * not merged. planned says that none has started; done, that the tracking issue or every unit counted has landed;
 * closed, that it then reads as closed and not as landed; and stopped, that it is not done and its run was cancelled or
 * its board abandoned.
 * @typedef {{
 *   readonly total: number;
 *   readonly landed: number;
 *   readonly dropped: number;
 *   readonly deferred: number;
 *   readonly left: number;
 *   readonly planned: boolean;
 *   readonly done: boolean;
 *   readonly closed: boolean;
 *   readonly current: readonly Unit[];
 *   readonly next?: Unit;
 *   readonly complete?: number;
 *   readonly stopped?: true;
 * }} Chain
 */
/**
 * A unit of a tracking issue: its number among the units, its issue where it has one, and words, what its run does
 * where its step does not say it.
 * @typedef {{
 *   readonly n?: number;
 *   readonly issue?: number;
 *   readonly repo?: string;
 *   readonly slug?: string;
 *   readonly name?: string;
 *   readonly state?: string;
 *   readonly step?: string;
 *   readonly route?: string;
 *   readonly blockedBy: readonly Named[];
 *   readonly words?: string;
 * }} Unit
 */
/**
 * A visit to a step: from and to in whole seconds from 1970, to not before from.
 * @typedef {{
 *   readonly step: string;
 *   readonly label?: string;
 *   readonly family?: string;
 *   readonly shade?: number;
 *   readonly from: number;
 *   readonly to: number;
 * }} Visit
 */
/**
 * The record of a run: its timed visits to its steps, how many have no time, its Rows and their as-built states, its
 * Quality Reviews and when it merged.
 * @typedef {{
 *   readonly visits: readonly Visit[];
 *   readonly untimed: number;
 *   readonly rows?: number;
 *   readonly asBuilt: Counts;
 *   readonly qa: readonly Review[];
 *   readonly merged?: Moment;
 * }} Run
 */

export {};
