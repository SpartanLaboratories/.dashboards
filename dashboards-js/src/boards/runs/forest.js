// The issue tree of one repository's runs: its Rows, its groups' tracking issues and its roadmap's issues, each
// standing once under the issue it is part of, in landing order; and what is read from the tree for each of them, its
// units, whether anything at or below it is in flight and the counts below it. A tree deeper than MAX_LEVELS is
// refused, however deep it is. Every function here is pure.
import { issueIdentity, issueLabel } from "../links.js";
import { titleWords } from "../parts.js";
import { counted, joined } from "../words.js";
import { rowStatus, shownState } from "./states.js";

/** @import { Entry, Group, Row, WorkBoard } from "./types.js" */

/**
 * An issue of the tree: its Row where it has one; what its roadmap says of its state on the tracker; the issues below
 * it, in landing order, and the one it hangs under; byFolder, whether its folder alone hangs it there, so that it is
 * no unit; and heading, for a root whose group has no issue, that group.
 * @typedef {{
 *   readonly identity: string;
 *   readonly number: number;
 *   readonly repo?: string;
 *   readonly row?: Row;
 *   readonly title?: string;
 *   readonly state?: string;
 *   readonly stateReason?: string;
 *   readonly kids: readonly Node[];
 *   readonly up?: Node;
 *   readonly byFolder: boolean;
 *   readonly heading?: Group;
 * }} Node
 */
/**
 * The issue tree of a board: nodes, every issue in the order the data names it, and roots, those that hang under none,
 * in the order they are drawn.
 * @typedef {{ readonly nodes: readonly Node[]; readonly roots: readonly Node[] }} Forest
 */
/** @typedef {"done" | "current" | "todo"} UnitStatus */
/**
 * A unit of an issue as a step of the issue's StepBar: identity, the identity of the unit's own issue, or unit-<n> for
 * a unit with no issue; name, the words it is shown by, left out where the data gives none; and status.
 * @typedef {{ readonly identity: string; readonly name?: string; readonly status: UnitStatus }} UnitStep
 */
/**
 * An issue of the tree while it is made: at, its place in the last roadmap entry that lists it, and parent, the number
 * of the issue it names as its parent.
 * @typedef {{ -readonly [K in keyof Omit<Node, "kids" | "up">]: Node[K] } & {
 *   kids: Draft[];
 *   up?: Draft;
 *   at?: number;
 *   parent?: number;
 * }} Draft
 */

/** The most levels a tree has, an issue under none being the first. */
export const MAX_LEVELS = 32;

/**
 * The order of two numbers, one that is left out last.
 * @param {number | undefined} first
 * @param {number | undefined} second
 * @returns {number}  below 0, 0 or above 0
 */
export function byNumber(first = Infinity, second = Infinity) {
  return first < second ? -1 : Number(first > second);
}

/**
 * The roadmap entries that issues are part of: for each issue one lists, the first entry that lists it, the ones that
 * span other issues left out.
 * @param {WorkBoard} model
 * @returns {ReadonlyMap<string, Entry>}  by the issue's identity
 */
export function roadmapParents(model) {
  /** @type {Map<string, Entry>} */
  const parents = new Map();
  for (const entry of model.roadmap.filter(({ spans }) => !spans)) {
    for (const { issue, repo } of entry.items) {
      const identity = issueIdentity(issue, repo, model.repo);
      if (!parents.has(identity)) {
        parents.set(identity, entry);
      }
    }
  }
  return parents;
}

/**
 * The issue each issue of a repository is part of: its Row's parent, else the roadmap entry that lists it.
 * @param {WorkBoard} model
 * @returns {(number: number) => number | undefined}
 */
export function parentsOf(model) {
  const rows = new Map(model.rows.map(({ issue, parent }) => [issue, parent]));
  const listed = roadmapParents(model);
  return (number) => rows.get(number) ?? listed.get(`#${number}`)?.issue;
}

//region Making the tree
// The digits that begin a numbered folder's name, before its hyphen.
//language=RegExp
const NUMBERED = /^([0-9]+)-/u;

/**
 * The issue a folder's path puts its issue under: the number of its next-to-last numbered folder.
 * @param {string | undefined} folder
 * @returns {number | undefined}
 */
function folderParent(folder) {
  const numbers = (folder ?? "")
    .replaceAll("\\", "/")
    .split("/")
    .flatMap((segment) => NUMBERED.exec(segment)?.[1] ?? []);
  const parent = numbers.at(-2);
  return parent === undefined ? undefined : Number(parent);
}

/**
 * The issues of the tree, met in the order of the Rows, then the groups, then the roadmap, each with the parent it
 * names.
 * @param {WorkBoard} model
 * @returns {ReadonlyMap<string, Draft>}
 */
function issuesOf(model) {
  /** @type {Map<string, Draft>} */
  const drafts = new Map();
  /**
   * @param {number} number
   * @param {string} [repo]
   */
  const draftOf = (number, repo) => {
    const identity = issueIdentity(number, repo, model.repo);
    /** @type {Draft} */
    const draft = drafts.get(identity) ?? {
      identity,
      number,
      ...(repo === undefined ? {} : { repo }),
      kids: [],
      byFolder: false,
    };
    drafts.set(identity, draft);
    return draft;
  };
  /**
   * @param {Draft} draft
   * @param {{ readonly title?: string; readonly state?: string; readonly stateReason?: string }} args  what the data
   *   says of the issue, which gives title, state and stateReason
   */
  const fill = (draft, { title, state, stateReason }) => {
    if (draft.title === undefined && title !== undefined) {
      draft.title = title;
    }
    if (draft.state === undefined && state !== undefined) {
      draft.state = state;
      if (stateReason !== undefined) {
        draft.stateReason = stateReason;
      }
    }
  };
  for (const row of model.rows) {
    const draft = draftOf(row.issue);
    draft.row = row;
    fill(draft, row.title === undefined ? {} : { title: row.title });
    if (row.parent !== undefined) {
      draft.parent = row.parent;
    }
  }
  for (const { issue, title } of model.groups) {
    if (issue !== undefined) {
      fill(draftOf(issue), title === undefined ? {} : { title });
    }
  }
  /** @type {[Draft, Entry["items"][number]][]} */
  const listed = [];
  for (const entry of model.roadmap) {
    fill(draftOf(entry.issue), entry);
    if (!entry.spans) {
      entry.items.forEach((item, index) => {
        const draft = draftOf(item.issue, item.repo);
        draft.at = index + 1;
        draft.parent ??= entry.issue;
        listed.push([draft, item]);
      });
    }
  }
  // After every entry: what an entry says of its own issue comes before what an item says of it.
  listed.forEach(([draft, item]) => fill(draft, item));
  for (const draft of drafts.values()) {
    // A fix names what it is a fix to, and its folder gives it no parent.
    const parent = draft.row?.fixOf === undefined ? folderParent(draft.row?.folder) : undefined;
    if (draft.parent === undefined && parent !== undefined && parent !== draft.number && drafts.has(`#${parent}`)) {
      draft.parent = parent;
      draft.byFolder = true;
    }
  }
  return drafts;
}

/**
 * Hangs each issue under its parent, the ones on a loop of parents under none.
 * @param {ReadonlyMap<string, Draft>} drafts
 */
function hang(drafts) {
  /** @param {Draft} draft */
  const parentOf = (draft) => (draft.parent === undefined ? undefined : drafts.get(`#${draft.parent}`));
  // Each issue is walked over once: a walk that meets an issue of its own has found a loop, and one that meets an
  // issue of an earlier walk has found nothing new.
  /** @type {Map<Draft, number>} */
  const walks = new Map();
  /** @type {Set<Draft>} */
  const looped = new Set();
  let walk = 0;
  for (const start of drafts.values()) {
    walk += 1;
    let at = /** @type {Draft | undefined} */ (start);
    while (at !== undefined && !walks.has(at)) {
      walks.set(at, walk);
      at = parentOf(at);
    }
    while (at !== undefined && walks.get(at) === walk && !looped.has(at)) {
      looped.add(at);
      at = parentOf(at);
    }
  }
  for (const draft of drafts.values()) {
    const parent = looped.has(draft) ? undefined : parentOf(draft);
    if (parent !== undefined) {
      draft.up = parent;
      parent.kids.push(draft);
    }
  }
}

/**
 * The place of an issue among its siblings: its Row's order, else its place on the roadmap.
 * @param {Draft} draft
 * @returns {number | undefined}
 */
function orderOf(draft) {
  return draft.row?.order ?? draft.at;
}

/**
 * The roots of the tree in their order, each root whose group has no issue given that group as its heading.
 * @param {readonly Draft[]} drafts
 * @param {readonly Group[]} groups
 * @returns {readonly Draft[]}
 */
function rootsOf(drafts, groups) {
  // Each root's rank is its run, and a lower rank is drawn first: 0, the issue of a group; 2, a root whose group has no
  // issue, which stands under that group as its heading; 1, every other root.
  const ranked = drafts
    .filter(({ up }) => up === undefined)
    .map((draft) => {
      const own = draft.repo === undefined ? groups.findIndex(({ issue }) => issue === draft.number) : -1;
      if (own !== -1) {
        return { draft, run: 0, group: own, order: undefined };
      }
      const place = groups.findIndex(({ key }) => key === draft.row?.group);
      const group = groups[place];
      if (group !== undefined && group.issue === undefined) {
        draft.heading = group;
        return { draft, run: 2, group: place, order: orderOf(draft) };
      }
      const order = draft.row === undefined ? draft.number : orderOf(draft);
      return { draft, run: 1, group: group === undefined ? groups.length : place, order };
    });
  return ranked
    .sort((a, b) => a.run - b.run || a.group - b.group || byNumber(a.order, b.order))
    .map(({ draft }) => draft);
}

/**
 * Whether a tree has no more levels than MAX_LEVELS, measured with a stack of its own.
 * @param {readonly Draft[]} roots
 * @returns {boolean}
 */
function isShallow(roots) {
  const stack = roots.map((draft) => ({ draft, level: 1 }));
  for (let top = stack.pop(); top !== undefined; top = stack.pop()) {
    const { draft, level } = top;
    if (level > MAX_LEVELS) {
      return false;
    }
    for (const kid of draft.kids) {
      stack.push({ draft: kid, level: level + 1 });
    }
  }
  return true;
}

/**
 * The issue tree of a board.
 * @param {WorkBoard} model
 * @returns {Forest | undefined}  frozen: nodes, every issue in the order it was met, and roots, those that hang under
 *   none, in theirs; undefined for a tree deeper than MAX_LEVELS
 */
export function forestOf(model) {
  const met = issuesOf(model);
  hang(met);
  const drafts = [...met.values()];
  for (const draft of drafts) {
    draft.kids.sort(
      (a, b) =>
        byNumber(orderOf(a), orderOf(b)) ||
        Number(a.row === undefined) - Number(b.row === undefined) ||
        a.number - b.number,
    );
  }
  const roots = rootsOf(drafts, model.groups);
  if (!isShallow(roots)) {
    return undefined;
  }
  for (const draft of drafts) {
    delete draft.at;
    delete draft.parent;
    Object.freeze(draft.kids);
    Object.freeze(draft);
  }
  return Object.freeze({ nodes: Object.freeze(drafts), roots: Object.freeze(roots) });
}
//endregion

//region Reading the tree
/**
 * The issues of the tree, depth first: each before those below it.
 * @param {readonly Node[]} nodes
 * @returns {readonly Node[]}
 */
export function depthFirst(nodes) {
  return nodes.flatMap((node) => [node, ...depthFirst(node.kids)]);
}

const AT_WORK = Object.freeze(["building", "planning", "halted", "escalated", "complete", "in-progress"]);
const OUT_OF_CHAIN = Object.freeze(["abandoned", "not-planned", "duplicate"]);

/**
 * A step of a StepBar.
 * @param {string} identity
 * @param {string | undefined} name
 * @param {UnitStatus} status
 * @returns {UnitStep}
 */
function unitStep(identity, name, status) {
  return Object.freeze({ identity, ...(name === undefined ? {} : { name }), status });
}

/**
 * The state of a sub-issue as a unit of the issue above it.
 * @param {Node} node
 * @param {readonly UnitStep[]} below  its own units, as its sub-issues give them
 * @returns {UnitStatus | undefined}  undefined for an issue that is no unit: out of the chain, or with no state
 *   recorded
 */
function unitStatus(node, below) {
  const { row, state, stateReason } = node;
  const status = row === undefined ? undefined : rowStatus(row);
  const out =
    status === undefined
      ? state === "CLOSED" && (stateReason === "NOT_PLANNED" || stateReason === "DUPLICATE")
      : OUT_OF_CHAIN.includes(status);
  if (out) {
    return undefined;
  }
  if (status === undefined ? state === "CLOSED" : status === "landed" || status === "merged") {
    return "done";
  }
  if ((status !== undefined && AT_WORK.includes(status)) || below.some((unit) => unit.status !== "todo")) {
    return "current";
  }
  return row !== undefined || state === "OPEN" || below.length > 0 ? "todo" : undefined;
}

/**
 * The units of an issue as its sub-issues in the tree give them, those its folder alone hangs there left out.
 * @param {Node} node
 * @param {string} own  the board's own repository
 * @returns {readonly UnitStep[]}
 */
function unitsBelow(node, own) {
  return node.kids
    .filter(({ byFolder }) => !byFolder)
    .flatMap((kid) => {
      const status = unitStatus(kid, unitsBelow(kid, own));
      const name = titleWords(kid.title) ?? issueLabel(kid.number, kid.repo, own);
      return status === undefined ? [] : [unitStep(kid.identity, name, status)];
    });
}

/**
 * The title of a Row's issue as the tree has it: the Row's, else its group's, else its roadmap entry's, else that of an
 * item of an entry that spans no other issues.
 * @param {Row} args  the Row, which gives issue and title
 * @param {WorkBoard} moreArgs  the board's model, which gives groups and roadmap
 * @returns {string | undefined}
 */
function titleOf({ issue: own, title }, { groups, roadmap }) {
  /** @param {readonly { readonly issue?: number; readonly repo?: string; readonly title?: string }[]} said */
  const titleIn = (said) =>
    said.find(({ issue, repo, title }) => issue === own && repo === undefined && title !== undefined)?.title;
  const items = roadmap.filter(({ spans }) => !spans).flatMap((entry) => entry.items);
  return title ?? titleIn(groups) ?? titleIn(roadmap) ?? titleIn(items);
}

/**
 * The units of a tracking issue, for its StepBar: those its board records; else, for a Row with a chain, the Rows of its
 * own group that name it as their parent, abandoned ones left out; else its sub-issues in the tree.
 * @param {Node} node
 * @param {WorkBoard} model
 * @returns {readonly UnitStep[]}  frozen; empty for an issue with none
 */
export function unitsOf(node, model) {
  const { row } = node;
  const recorded = (row?.chain?.units ?? []).map(({ n, issue, repo, slug, name, state }) => {
    const label = issue === undefined ? undefined : `#${issue}`;
    const identity = issue === undefined ? `unit-${n}` : issueIdentity(issue, repo, model.repo);
    const status = state === "done" || state === "current" ? state : "todo";
    return unitStep(identity, titleWords(name) ?? slug ?? label, status);
  });
  if (recorded.length > 0) {
    return Object.freeze(recorded);
  }
  const rows = row?.chain === undefined ? [] : model.rows.filter((other) => other.parent === row.issue);
  const named = rows
    .filter((other) => other.group === row?.group && rowStatus(other) !== "abandoned")
    .toSorted((a, b) => byNumber(a.order, b.order))
    .map((other) => {
      const status = rowStatus(other);
      const step = status === "landed" ? "done" : AT_WORK.includes(status) ? "current" : "todo";
      return unitStep(`#${other.issue}`, titleWords(titleOf(other, model)) ?? `#${other.issue}`, step);
    });
  return Object.freeze(named.length > 0 ? named : unitsBelow(node, model.repo));
}

/**
 * Whether an issue, or any below it, is in flight: at work, waiting, complete and not merged, or up next.
 * @param {Node} node
 * @returns {boolean}
 */
export function inFlight(node) {
  const { row, kids } = node;
  const status = row === undefined ? undefined : rowStatus(row);
  return (
    row?.active === true ||
    (status !== undefined && (AT_WORK.includes(status) || status === "next")) ||
    kids.some(inFlight)
  );
}

/**
 * How many issues below one, itself among them, a Row of which counts: one with sub-issues counts by theirs, and by
 * itself only where none of theirs does.
 * @param {Node} node
 * @param {(row: Row) => boolean} counts
 * @returns {number}
 */
function countOf(node, counts) {
  const below = node.kids.reduce((sum, kid) => sum + countOf(kid, counts), 0);
  return below > 0 ? below : Number(node.row !== undefined && counts(node.row));
}

/**
 * What stands below an issue, in words: its sub-issues, and those below it that are at work, waiting, up next and
 * landed, a count of 0 left out.
 * @param {Node} node  one with sub-issues
 * @returns {string}  such as 4 sub-issues · 1 at work · 2 landed
 */
export function belowWords(node) {
  /** @type {readonly (readonly [string, (row: Row) => boolean])[]} */
  const kinds = [
    ["at work", (row) => row.active],
    ["waiting on you", (row) => ["halted", "escalated"].includes(rowStatus(row))],
    ["up next", (row) => rowStatus(row) === "next"],
    ["landed", (row) => shownState(row) === "landed"],
  ];
  const counts = kinds.map(([words, counts]) => {
    const count = node.kids.reduce((sum, kid) => sum + countOf(kid, counts), 0);
    return count > 0 ? `${count} ${words}` : undefined;
  });
  return joined([counted(node.kids.length, "sub-issue"), ...counts]);
}
//endregion
