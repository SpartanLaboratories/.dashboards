// Where the addresses of an issue's board lead and what is written for each: the boards of the issues it names, the
// references of its Rows and of a unit's mirror, the keys its Rows, options and sections are chosen by and those of
// what the further Tabs choose, the page of a system, and the files of a Row nested by their folders. An address that
// leads nowhere in the repository keeps its words and opens nothing. Every function here is pure.
import { openLink } from "../../elements/actions.js";
import { Chip, CodeLabel, Text } from "../../elements/elements.js";
import { matches } from "../../elements/patterns.js";
import {
  boardFrom,
  boardLink,
  commitUrl,
  fileFrom,
  githubFile,
  issueIdentity,
  pathFrom,
  pullUrl,
  selectionKey,
} from "../links.js";
import { issueChip, keyPart, kept, proseGroup } from "../parts.js";

/** @import { Action, BoardElement } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { FileNode, Option, PlanBoard, PlanSystem, References, Row } from "./types.js" */

//region Boards and folders
/**
 * The action that opens a board of another repository by the address of its page.
 * @param {string} address
 * @returns {Action | undefined}  the board, by its key where its folder makes one, else the page itself; undefined for
 *   an address that is none of the web
 */
function boardElsewhere(address) {
  const page = githubFile(address);
  const board = page === undefined ? undefined : boardLink(page.repo, page);
  return board ?? (matches("href", address) ? openLink({ href: address }) : undefined);
}

/**
 * The place of a board's issues: a number alone is one of its repository, and an issue's board is the one the data
 * names, a unit's own before any other. The board's own issue has none, so that its number opens GitHub.
 * @param {PlanBoard} model
 * @returns {Place}
 */
export function placeOf(model) {
  const own = model.repo;
  /** @type {Map<string, Action>} */
  const boards = new Map();
  /** @param {number | undefined} issue @param {string | undefined} repo @param {string | undefined} address */
  const add = (issue, repo, address) => {
    if (issue === undefined || address === undefined) {
      return;
    }
    const action = repo === undefined ? boardFrom(model.folder, address, own) : boardElsewhere(address);
    if (action !== undefined) {
      boards.set(issueIdentity(issue, repo, own), action);
    }
  };
  for (const [issue, address] of model.issueBoards) {
    add(issue, undefined, address);
  }
  for (const related of [model.parent, model.fixOf]) {
    add(related?.issue, related?.repo, related?.board);
  }
  for (const { unit } of model.tracking ? model.rows : []) {
    const { issue, repo } = unit?.named ?? {};
    add(issue, repo, repo === undefined ? unit?.board : unit?.reading?.board);
  }
  boards.delete(issueIdentity(model.issue, undefined, own));
  return Object.freeze({
    prefix: "",
    repo: own,
    /** @type {Place["boardOf"]} */
    boardOf: (number, repo) => boards.get(issueIdentity(number, repo, own)),
  });
}

/**
 * Where the addresses of a board are read from.
 * @param {PlanBoard} model
 * @param {string} folder  the path of the folder they are relative to
 * @returns {References}
 */
export function referencesOf(model, folder) {
  return Object.freeze({ repo: model.repo, folder, place: placeOf(model) });
}

/**
 * Where the addresses of a unit's mirror are read from.
 * @param {Row} row  the unit's
 * @param {References} refs  those of the board
 * @returns {References}  of the folder of the unit's board, or of the board's own where that is not known
 */
export function unitReferences(row, refs) {
  const address = row.unit?.board;
  const path = address?.includes("/") === true ? pathFrom(refs.folder, address) : undefined;
  return path === undefined
    ? refs
    : Object.freeze({ ...refs, folder: path.slice(0, Math.max(path.lastIndexOf("/"), 0)) });
}

/**
 * What a system's name opens: its board, else its page. Where the data has a table of links, the addresses are that
 * table's, read from the board's folder; else they are the system's own, read from the repository's root.
 * @param {PlanSystem} system
 * @param {PlanBoard} model
 * @returns {Action | undefined}
 */
export function systemAction(system, model) {
  const { links } = model;
  if (links === undefined) {
    const address = system.board ?? system.page;
    return address === undefined ? undefined : fileFrom("", address);
  }
  /** @param {readonly (readonly [string, string])[]} addresses */
  const addressIn = (addresses) => addresses.find(([slug]) => slug === system.slug)?.[1];
  const address = addressIn(links.boards) ?? addressIn(links.pages);
  return address === undefined ? undefined : fileFrom(model.folder, address);
}
//endregion

//region References
// A commit's hash, whole or shortened to 7 characters or more.
//language=RegExp
const SHA = /^[0-9a-f]{7,40}$/u;
// A pull request: PR 5 or PR #5.
//language=RegExp
const PULL_REFERENCE = /^PR #?(\d+)$/iu;
// An issue: #5, or <owner>/<name>#5 of another repository.
//language=RegExp
const ISSUE_REFERENCE = /^([\w.-]+\/[\w.-]+)?#(\d+)$/u;
// How an address on GitHub begins, which its words leave out.
//language=RegExp
const GITHUB = /^https?:\/\/(?:www\.)?github\.com\//u;
// A path to a file of a known extension, which no letter, digit or '_' follows; then its anchor; then any text, such as
// the line in plan.md:12.
//language=RegExp
const FILE_REFERENCE = /^([\w./-]+\.(?:md|html|json|kts|kt|dsl|txt))(?!\w)(#[\w-]+)?([\s\S]*)$/u;
// A path to a folder: it ends with '/'.
//language=RegExp
const FOLDER_REFERENCE = /^[\w./-]+\/$/u;

/**
 * The number that digits write, where an issue or a pull request can have it.
 * @param {string | undefined} digits
 * @returns {number | undefined}
 */
function numberIn(digits) {
  const number = Number(digits);
  return Number.isSafeInteger(number) && number > 0 ? number : undefined;
}

/**
 * An action as an element's fields hold it.
 * @param {Action | undefined} action
 * @returns {{ readonly action?: Action }}
 */
function opening(action) {
  return action === undefined ? {} : { action };
}

/**
 * Whether an address is a commit's hash, whole or shortened to 7 characters or more.
 * @param {string} address
 * @returns {boolean}
 */
export function isCommit(address) {
  return SHA.test(address);
}

/**
 * What is written for a reference: a commit, a pull request, an issue, an address of the web, a file with its anchor
 * and what follows it, a folder, or, for any other words, the words as a sentence.
 * @param {string} key
 * @param {string | undefined} address
 * @param {References} refs  where a relative address is read from
 * @param {string} [label]  the words of a link, of a file and of a folder, in place of the address
 * @returns {readonly BoardElement[]}  one element, or two for a file that text follows; none for no address and
 *   for words that hold nothing
 */
export function referenceOf(key, address, refs, label) {
  if (address === undefined) {
    return [];
  }
  if (isCommit(address)) {
    return [CodeLabel({ key, action: openLink({ href: commitUrl(refs.repo, address) }), text: address })];
  }
  const pull = numberIn(PULL_REFERENCE.exec(address)?.[1]);
  if (pull !== undefined) {
    return [Chip({ key, action: openLink({ href: pullUrl(refs.repo, pull) }), text: `PR #${pull}` })];
  }
  const [, repo, digits] = ISSUE_REFERENCE.exec(address) ?? [];
  const issue = numberIn(digits);
  if (issue !== undefined) {
    return [issueChip(key, issue, repo === refs.repo ? undefined : repo, refs.place)];
  }
  if (matches("href", address)) {
    const words = address.replace(GITHUB, "");
    return [Text({ key, action: openLink({ href: address }), text: label ?? (words === "" ? address : words) })];
  }
  const [, path, anchor = "", rest = ""] = FILE_REFERENCE.exec(address) ?? [];
  if (path !== undefined) {
    const after = rest.trim();
    return kept([
      CodeLabel({ key, ...opening(fileFrom(refs.folder, path)), text: label ?? `${path}${anchor}` }),
      after === "" ? undefined : Text({ key: `${key}/rest`, text: after }),
    ]);
  }
  if (FOLDER_REFERENCE.test(address)) {
    return [CodeLabel({ key, text: label ?? address })];
  }
  return kept([proseGroup(key, address, refs.place)]);
}
//endregion

//region Selection keys
/**
 * The key a Row is chosen by: its unit's issue, the same on every board, or its own id.
 * @param {Row} row
 * @param {Place} place
 * @returns {string}
 */
export function rowKey(row, place) {
  const { issue, repo = place.repo } = row.unit?.named ?? {};
  return issue === undefined ? `row:${row.id}` : selectionKey(repo, issue);
}

/**
 * The key an option is chosen by.
 * @param {Row} row  the Row it stands in
 * @param {Option} option
 * @returns {string}
 */
export function optionKey(row, option) {
  return `option:${row.id}/${option.id}`;
}

// A character of white space, which no file's address holds.
//language=RegExp
const WHITE_SPACE = /\s/u;

/**
 * The key a section of a document is chosen by.
 * @param {string | undefined} address  the document's, with the section's anchor
 * @param {References} refs
 * @returns {string | undefined}  undefined for an address that names no file of the repository
 */
export function sectionKey(address, refs) {
  if (address === undefined) {
    return undefined;
  }
  const at = address.includes("#") ? address.indexOf("#") : address.length;
  const file = address.slice(0, at);
  if (WHITE_SPACE.test(file) || file.endsWith("/")) {
    return undefined;
  }
  const path = pathFrom(refs.folder, file);
  const anchor = address.slice(at + 1);
  return path !== undefined && matches("path", path)
    ? `section:${path}${anchor === "" ? "" : `#${anchor}`}`
    : undefined;
}

/**
 * The key the statements of one as-built state are chosen by.
 * @param {string} state  the state's name
 * @returns {string}
 */
export function statementsKey(state) {
  return `statements:${state}`;
}

/**
 * What a stage of an implementation is known by: its id, or, for one with none, its place among the stages after at/,
 * which no id is, since an id holds no '/'.
 * @param {string | undefined} id
 * @param {number} place  from 1
 * @returns {string}
 */
function stageIdentity(id, place) {
  return id ?? `at/${place}`;
}

/**
 * The key a stage of an implementation is chosen by.
 * @param {string | undefined} id  the stage's id
 * @param {number} place  its place among the stages, from 1
 * @returns {string}
 */
export function stageKey(id, place) {
  return `stage:${stageIdentity(id, place)}`;
}

/**
 * The key a Row at a stage is chosen by.
 * @param {Row} row
 * @param {string | undefined} id  the stage's id
 * @param {number} place  the stage's place among the stages, from 1
 * @returns {string}
 */
export function cellKey(row, id, place) {
  return `cell:${row.id}/${stageIdentity(id, place)}`;
}

/**
 * The key the test classes of one test set linked to a Row, or to a unit, are chosen by.
 * @param {Row} row
 * @param {string} set  the set's name; none for no test set
 * @returns {string}
 */
export function linkedKey(row, set) {
  return `tests:${row.id}/${set}`;
}

/**
 * The key a test class is chosen by.
 * @param {string} list  the list it stands in: added, amended or relevant
 * @param {string} identity  what it is known by, as its element keys hold it
 * @returns {string}
 */
export function classKey(list, identity) {
  return `test:${list}/${identity}`;
}

/**
 * The key an entry of the consequences is chosen by.
 * @param {string} section  its section's name
 * @param {number} n  its number in the data's order, from 1
 * @returns {string}
 */
export function consequenceKey(section, n) {
  return `consequence:${section}/${n}`;
}

/**
 * The key an interface or an abstract class new in an ABI dump is chosen by.
 * @param {string | undefined} path  the dump's
 * @param {number} place  the dump's place among the dumps, from 1, which stands after at/ for a dump with no path
 * @param {string} name  the interface's or the class's
 * @returns {string}  the path and the name as an element's key holds free text, so that no path is at/ and a number
 */
export function seamKey(path, place, name) {
  return `seam:${path === undefined ? `at/${place}` : keyPart(path)}/${keyPart(name)}`;
}

/**
 * The key a folder the change touched is chosen by.
 * @param {string} path  as the data writes it; ./ for the files at the root
 * @returns {string}
 */
export function folderKey(path) {
  return `folder:${path}`;
}

/**
 * The key a file the change touched is chosen by.
 * @param {string} path  as the data writes it
 * @returns {string}
 */
export function fileKey(path) {
  return `file:${path}`;
}
//endregion

//region Files
// One './' or more at the head of a path.
//language=RegExp
const HERE = /^(?:\.\/)+/u;

/**
 * The folders a file's path stands in: its module, the folders before src/<set>/ or else the top folder; its source
 * set; and the rest as one line.
 * @param {readonly string[]} folders  their names, from the repository's root
 * @returns {readonly { readonly level: "module" | "set" | "folder"; readonly name: string; readonly path: string }[]}
 */
function levelsOf(folders) {
  const src = folders.indexOf("src");
  const set = src === -1 ? undefined : folders[src + 1];
  const top = set === undefined ? 1 : src;
  const rest = folders.slice(set === undefined ? 1 : src + 2);
  /** @type {{ level: "module" | "set" | "folder"; name: string; path: string }[]} */
  const levels = [];
  let path = "";
  /** @param {"module" | "set" | "folder"} level @param {string} name @param {string} below */
  const add = (level, name, below) => {
    path += below;
    levels.push({ level, name, path });
  };
  const moduleName = folders.slice(0, top).join("/");
  if (moduleName !== "") {
    add("module", moduleName, `${moduleName}/`);
  }
  if (set !== undefined) {
    add("set", set, `src/${set}/`);
  }
  if (rest.length > 0) {
    add("folder", `${rest.join("/")}/`, `${rest.join("/")}/`);
  }
  return levels;
}

/**
 * Files nested by their folders, each folder at the place of its first file and each file once.
 * @param {readonly string[]} files  their paths; one with '/' at its end stands as a file of the folder it is in
 * @returns {readonly FileNode[]}
 */
export function fileTree(files) {
  /** @typedef {Omit<FileNode, "kids" | "count"> & { readonly kids: Building[] }} Building */
  /** @type {Building[]} */
  const roots = [];
  /** @type {Set<string>} */
  const seen = new Set();
  for (const file of files) {
    const path = file.trim().replaceAll("\\", "/").replace(HERE, "");
    const segments = path.split("/").filter((segment) => segment !== "");
    const name = segments.pop();
    if (name === undefined || seen.has(path)) {
      continue;
    }
    seen.add(path);
    let kids = roots;
    for (const level of levelsOf(segments)) {
      let folder = kids.find((kid) => kid.level === level.level && kid.name === level.name);
      if (folder === undefined) {
        folder = { ...level, kids: [] };
        kids.push(folder);
      }
      ({ kids } = folder);
    }
    kids.push({ level: "file", name: path.endsWith("/") ? `${name}/` : name, path, kids: [] });
  }
  /** @param {readonly Building[]} nodes @returns {readonly FileNode[]} */
  const finished = (nodes) =>
    Object.freeze(
      nodes.map((node) => {
        const kids = finished(node.kids);
        const count = node.level === "file" ? 1 : kids.reduce((sum, kid) => sum + kid.count, 0);
        return Object.freeze({ ...node, count, kids });
      }),
    );
  return finished(roots);
}
//endregion
