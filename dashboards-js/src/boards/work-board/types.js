// The types of a repository work board's checked model: what read.js makes of a board.json and every other module of
// the folder draws from. Types alone: the module exports no value. Every value of a model is frozen, a list its data
// leaves out is empty, a flag left out is false, and a chain's count or a run's untimed visits left out are 0. A repo
// stands only where it is another repository than the board's own.

/**
 * A moment as the data writes it: written, the string itself; for a stamp, stamp, its whole-second UTC form, and
 * seconds, its whole seconds from 1970; and day, the number of the day its first ten characters write, where they do.
 * @typedef {{
 *   readonly written: string;
 *   readonly stamp?: string;
 *   readonly seconds?: number;
 *   readonly day?: number;
 * }} Moment
 */
/**
 * Names with their counts, the names the board knows first, in its order, then the others in the order of the names.
 * @typedef {readonly (readonly [string, number])[]} Counts
 */

/**
 * A repository work board: its repository, when it was made and from what, and what its data lists. live stands on the
 * live board alone, with the number of worktrees it was read from where that is given.
 * @typedef {{
 *   readonly repo: string;
 *   readonly generated?: Moment;
 *   readonly asOf?: Moment;
 *   readonly tree?: { readonly ref?: string; readonly sha?: string };
 *   readonly live?: { readonly worktrees?: number };
 *   readonly links?: { readonly repoBoard?: string; readonly readme?: string };
 *   readonly systems: readonly System[];
 *   readonly groups: readonly Group[];
 *   readonly rows: readonly Row[];
 *   readonly roadmap: readonly Entry[];
 *   readonly unscheduled: readonly Unscheduled[];
 * }} WorkBoard
 */
/**
 * A system of the repository: top, the name of the system it is part of, and slot, the place of its colour.
 * @typedef {{
 *   readonly slug: string;
 *   readonly name?: string;
 *   readonly top?: string;
 *   readonly slot?: number;
 *   readonly status?: string;
 * }} System
 */
/**
 * A group of the Rows: a tracking issue's, by its number, or one of issues that have none.
 * @typedef {{ readonly key: string; readonly issue?: number; readonly title?: string }} Group
 */
/**
 * One issue of the repository, with what its board and the tracker record of it. spans says that it is a roadmap over
 * other issues; tracker stands where the issue was read from the tracker.
 * @typedef {{
 *   readonly issue: number;
 *   readonly title?: string;
 *   readonly parent?: number;
 *   readonly status?: string;
 *   readonly state?: string;
 *   readonly created?: Moment;
 *   readonly spans: boolean;
 *   readonly waitsOn: readonly Dependency[];
 *   readonly blocks: readonly Blocked[];
 *   readonly board?: string;
 *   readonly folder?: string;
 *   readonly branch?: string;
 *   readonly system?: string;
 *   readonly systemName?: string;
 *   readonly systemArchived: boolean;
 *   readonly step?: string;
 *   readonly detail?: string;
 *   readonly tracker?: { readonly pr?: { readonly number?: number; readonly state?: string } };
 *   readonly qa: readonly Review[];
 *   readonly qaMax?: number;
 *   readonly fixOf?: number;
 *   readonly closed: boolean;
 *   readonly landed?: Landing;
 *   readonly reconciliation?: { readonly state?: string; readonly landed?: number; readonly total?: number };
 *   readonly active: boolean;
 *   readonly chain?: Chain;
 *   readonly blockedBy: readonly Blocker[];
 *   readonly group?: string;
 *   readonly order?: number;
 *   readonly run?: Run;
 * }} Row
 */
/**
 * An issue a Row waits on. locality is null where the data says that no locality fits, and absent where it is left out
 * and read from the repository.
 * @typedef {{
 *   readonly issue: number;
 *   readonly repo?: string;
 *   readonly state?: string;
 *   readonly stateReason?: string;
 *   readonly build?: string;
 *   readonly locality?: string | null;
 *   readonly via?: string;
 *   readonly why?: string;
 * }} Dependency
 */
/**
 * An issue a Row holds up, or lets go ahead.
 * @typedef {{
 *   readonly issue: number;
 *   readonly repo?: string;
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
 * An issue's landing: into, the branch it was merged into where that is not the default one.
 * @typedef {{
 *   readonly pr?: number;
 *   readonly version?: string;
 *   readonly date?: Moment;
 *   readonly into?: string;
 * }} Landing
 */
/**
 * A tracking issue's units and their counts.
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
 *   readonly units: readonly Unit[];
 * }} Chain
 */
/**
 * A unit of a tracking issue: its number among the units, and its issue where it has one.
 * @typedef {{
 *   readonly n?: number;
 *   readonly issue?: number;
 *   readonly repo?: string;
 *   readonly slug?: string;
 *   readonly name?: string;
 *   readonly state?: string;
 *   readonly step?: string;
 *   readonly route?: string;
 *   readonly blockedBy: readonly Blocker[];
 * }} Unit
 */
/**
 * What holds up the unit that is next: an issue, or a unit that has none yet.
 * @typedef {{
 *   readonly issue?: number;
 *   readonly repo?: string;
 *   readonly unit?: number;
 *   readonly slug?: string;
 * }} Blocker
 */
/**
 * The record of an issue's run: its timed visits to its steps, how many have no time, its Rows and their as-built
 * states, its Quality Reviews and when it merged.
 * @typedef {{
 *   readonly visits: readonly Visit[];
 *   readonly untimed: number;
 *   readonly rows?: number;
 *   readonly asBuilt: Counts;
 *   readonly qa: readonly Review[];
 *   readonly merged?: Moment;
 * }} Run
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
 * An entry of the roadmap: a tracking issue with the issues it lists.
 * @typedef {{
 *   readonly issue: number;
 *   readonly title?: string;
 *   readonly state?: string;
 *   readonly stateReason?: string;
 *   readonly spans: boolean;
 *   readonly items: readonly Item[];
 * }} Entry
 */
/**
 * An issue a roadmap's entry lists.
 * @typedef {{
 *   readonly issue: number;
 *   readonly repo?: string;
 *   readonly title?: string;
 *   readonly state?: string;
 *   readonly stateReason?: string;
 * }} Item
 */
/**
 * An open issue on no roadmap.
 * @typedef {{
 *   readonly issue: number;
 *   readonly title?: string;
 *   readonly labels: readonly string[];
 *   readonly system?: string;
 * }} Unscheduled
 */

export {};
