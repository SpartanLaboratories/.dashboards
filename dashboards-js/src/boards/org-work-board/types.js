// The types of an organization's checked model: what read.js makes of an org work board's data, and what its displays
// draw from. Types alone: the module exports no value. Every value of a model is frozen, a list its data leaves out is
// empty, a flag left out is false, and a repository's links left out are an empty object.

/** @typedef {import("../reading.js").Moment} Moment */
/** @typedef {import("../runs/types.js").WorkBoard} WorkBoard */
/** @typedef {import("../runs/forest.js").Forest} Forest */

/**
 * An org work board: its organization, when it was made, whether it is the live board, the organization's own
 * repositories, its sub-organizations with theirs, and the repositories it names and does not show.
 * @typedef {{
 *   readonly organization: string;
 *   readonly generated?: Moment;
 *   readonly live: boolean;
 *   readonly repositories: readonly Repository[];
 *   readonly organizations: readonly Organization[];
 *   readonly notShown: readonly NotShown[];
 * }} OrgWorkBoard
 */
/**
 * A sub-organization: its owner on GitHub, and the organization it is part of.
 * @typedef {{
 *   readonly owner: string;
 *   readonly parent?: string;
 *   readonly repositories: readonly Repository[];
 * }} Organization
 */
/**
 * A repository: repo, its owner and its name with a '/' between; head, the commit at the end of its default branch;
 * boards, the issue boards GitHub holds, by their issues' numbers in order; unlinked, those it does not hold yet; and
 * board, its own work-board data with the issue tree made of it.
 * @typedef {{
 *   readonly owner: string;
 *   readonly name: string;
 *   readonly repo: string;
 *   readonly defaultBranch?: string;
 *   readonly head?: string;
 *   readonly source?: Source;
 *   readonly links: { readonly repoBoard?: string; readonly readme?: string };
 *   readonly boards: readonly (readonly [number, Page])[];
 *   readonly unlinked: readonly Unlinked[];
 *   readonly board?: { readonly model: WorkBoard; readonly forest: Forest };
 * }} Repository
 */
/**
 * Where a repository's data was read: its file, view, live or committed, and when it and the tracker's data were made.
 * @typedef {{
 *   readonly file?: string;
 *   readonly view?: string;
 *   readonly generated?: Moment;
 *   readonly asOf?: Moment;
 * }} Source
 */
/**
 * An issue board's page: its path in its repository, and the branch or the commit GitHub holds it at.
 * @typedef {{ readonly path?: string; readonly ref?: string }} Page
 */
/**
 * An issue board GitHub does not hold yet: its issue, and its page's path in the repository.
 * @typedef {{ readonly issue: number; readonly path?: string }} Unlinked
 */
/**
 * A repository the board does not show, and why.
 * @typedef {{ readonly repository: string; readonly why?: string }} NotShown
 */

export {};
