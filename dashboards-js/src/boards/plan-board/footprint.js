// What an issue's board derives of the lines its change touched, folder by folder, once for the displays that read
// them: the kinds of file; the repository as a folder, with the files at its root as one more; a folder's lines of the
// kinds counted and those of its own files; the folders shown in one, the most lines first, a folder that holds one
// folder alone drawn as one with it; a folder's tone; and what each Row's references find in the change, with the Rows
// that reach each folder and file. Of the folders and of the files of one path the first stands. A kind of file no
// table knows is counted nowhere. Every function here is pure.
import { byCodeUnits } from "../reading.js";
import { systemOf, systemTone } from "../systems.js";
import { eachOnce } from "./standing.js";

/** @import { Tone } from "../../elements/types.js" */
/** @import * as Model from "./types.js" */

//region Kinds of file
/**
 * The kinds of file a change touches, in the order they are drawn, each with its words.
 * @type {Readonly<Record<string, string>>}
 */
export const FILE_KINDS = Object.freeze({
  code: "code",
  tests: "tests",
  dump: "ABI dumps",
  build: "build files",
  documents: "documents",
  boards: "generated boards",
});

/**
 * The kinds counted before the generated boards are: all but those.
 * @type {readonly string[]}
 */
export const COUNTED = Object.freeze(Object.keys(FILE_KINDS).filter((kind) => kind !== "boards"));

/** The kinds a system owns: a folder that holds a line of none of them has no system's tone. */
const OF_A_SYSTEM = Object.freeze(["code", "tests", "dump"]);
/** The path of the files at the repository's root, as a folder. */
const AT_ROOT = "./";
//endregion

//region A folder's lines
/**
 * A folder's lines of some kinds.
 * @param {Model.Folder} folder
 * @param {readonly string[]} kinds
 * @returns {number}  0 where it holds none of them
 */
export function countedIn(folder, kinds) {
  return folder.kinds.reduce((sum, [kind, lines]) => (kinds.includes(kind) ? sum + lines : sum), 0);
}

/**
 * The folders of a folder that hold a line of some kinds.
 * @param {Model.Folder} folder
 * @param {readonly string[]} kinds
 * @returns {readonly Model.Folder[]}  in the folder's own order
 */
function heldIn(folder, kinds) {
  return folder.children.filter((child) => countedIn(child, kinds) > 0);
}

/**
 * A folder's name below the folder it stands in.
 * @param {Model.Folder} folder
 * @param {Model.Folder} above  the folder it stands in
 * @returns {string}  its path without that of the folder above, where it begins with it; for the files at the root,
 *   their words
 */
function nameBelow(folder, above) {
  if (folder.path === AT_ROOT) {
    return "files at the root";
  }
  const below = above.path !== "" && folder.path.startsWith(above.path);
  return below ? folder.path.slice(above.path.length) : folder.path;
}

/**
 * The folders shown in a folder: those that hold a line of the kinds, the most lines first, those of the same count by
 * the code units of their paths. A folder that holds exactly one folder with a line of the kinds, and of the same
 * count, is drawn as one with it, by both names, and so on down; one that holds one such folder of fewer lines has
 * files of its own that changed, and stands by itself.
 * @param {Model.Folder} folder
 * @param {readonly string[]} kinds  the kinds counted
 * @returns {readonly Model.Shown[]}  each with the folders shown in it, down the levels the record keeps
 */
export function foldersIn(folder, kinds) {
  /** @param {Model.Folder} first @param {Model.Folder} second */
  const byLines = (first, second) =>
    countedIn(second, kinds) - countedIn(first, kinds) || byCodeUnits(first.path, second.path);
  return Object.freeze(
    heldIn(folder, kinds)
      .toSorted(byLines)
      .map((child) => {
        let inner = child;
        let label = nameBelow(child, folder);
        for (;;) {
          const [only, ...others] = heldIn(inner, kinds);
          if (only === undefined || others.length > 0 || countedIn(only, kinds) !== countedIn(inner, kinds)) {
            break;
          }
          label += nameBelow(only, inner);
          inner = only;
        }
        const lines = countedIn(inner, kinds);
        const below = inner.children.reduce((sum, held) => sum + countedIn(held, kinds), 0);
        return Object.freeze({
          folder: inner,
          label,
          lines,
          own: Math.max(0, lines - below),
          folders: foldersIn(inner, kinds),
        });
      }),
  );
}

/**
 * The tone a folder is drawn in. Where a line of code, tests or ABI dumps among the kinds changed in it: its system's,
 * where one system of the board owns it and has a colour, plain for Internal Tooling among them; else strong-neutral,
 * for several systems and for one with no colour on this board. With documents, build files and generated boards
 * alone: neutral.
 * @param {Model.Folder} folder
 * @param {readonly string[]} kinds  the kinds counted
 * @param {Model.PlanBoard} model
 * @returns {Tone}
 */
export function folderTone(folder, kinds, model) {
  const owned = kinds.filter((kind) => OF_A_SYSTEM.includes(kind));
  if (countedIn(folder, owned) === 0) {
    return "neutral";
  }
  const tone = systemTone(systemOf(model, folder.system));
  return tone === "neutral" ? "strong-neutral" : tone;
}
//endregion

//region The repository as a folder
/**
 * Folders with each path once over them all, whatever folder holds it: the first counts, a folder before those it
 * holds, and a later one is left out with what it holds.
 * @param {readonly Model.Folder[]} folders
 * @returns {readonly Model.Folder[]}
 */
function oncePerPath(folders) {
  /** @type {Set<string>} */
  const met = new Set();
  /** @param {readonly Model.Folder[]} held @returns {readonly Model.Folder[]} */
  const firstOf = (held) =>
    Object.freeze(
      held.flatMap((folder) => {
        if (met.has(folder.path)) {
          return [];
        }
        met.add(folder.path);
        return [Object.freeze({ ...folder, children: firstOf(folder.children) })];
      }),
    );
  return firstOf(folders);
}

/**
 * The repository as a folder: its folders are the record's top folders, and the files at its root are one more, ./,
 * where a file is left: the totals less the sum of the top folders, in files, in lines added and removed and in each
 * kind's lines, none below 0. It is taken from no list, since the record names only the largest files; a folder of
 * the record with that path stands in its place.
 * @param {Model.Footprint} record
 * @returns {Model.Folder}
 */
function rootOf(record) {
  const { totals } = record;
  const tree = oncePerPath(record.tree);
  /** @param {"files" | "add" | "del"} field */
  const left = (field) => Math.max(0, totals[field] - tree.reduce((sum, folder) => sum + folder[field], 0));
  const known = totals.byKind.filter(([kind]) => Object.hasOwn(FILE_KINDS, kind));
  const kinds = known.map(([kind, { add, del }]) => Object.freeze(/** @type {const} */ ([kind, add + del])));
  const ownKinds = kinds.flatMap(([kind, lines]) => {
    const rest = lines - tree.reduce((sum, folder) => sum + countedIn(folder, [kind]), 0);
    return rest > 0 ? [Object.freeze(/** @type {const} */ ([kind, rest]))] : [];
  });
  const own = Object.freeze({
    path: AT_ROOT,
    files: left("files"),
    add: left("add"),
    del: left("del"),
    kinds: Object.freeze(ownKinds),
    children: Object.freeze([]),
  });
  return Object.freeze({
    path: "",
    files: totals.files,
    add: totals.add,
    del: totals.del,
    kinds: Object.freeze(kinds),
    children: oncePerPath([...tree, ...(own.files > 0 ? [own] : [])]),
  });
}

/**
 * Every folder below one by its path.
 * @param {Model.Folder} root
 * @returns {Map<string, Model.Folder>}  in the order a walk meets them, a folder before those it holds
 */
function foldersOf(root) {
  /** @type {Map<string, Model.Folder>} */
  const folders = new Map();
  /** @param {Model.Folder} folder */
  const walk = (folder) => {
    for (const child of folder.children) {
      folders.set(child.path, child);
      walk(child);
    }
  };
  walk(root);
  return folders;
}
//endregion

//region A Row's references
// What parts an entry of the evidence from its words: a dash, long, short or plain, between white space.
//language=RegExp
const DASH = /\s+[—–-]\s+/u;
// White space.
//language=RegExp
const WHITE_SPACE = /\s+/u;
// From the first colon after a reference's last slash to the end, the number of a line, and of a column where one
// follows: a colon and, to the end, no slash.
//language=RegExp
const AFTER_COLON = /:[^/]*$/u;
// A leading ./ of a path.
//language=RegExp
const LEADING_HERE = /^\.\//u;
// A reference to a file: it does not begin with '#', holds no white space, and ends in a point and letters or digits.
//language=RegExp
const FILE_REFERENCE = /^[^#\s]\S*\.[A-Za-z0-9]+$/u;
// An address of the web.
//language=RegExp
const WEB_ADDRESS = /^https?:/u;
/** The folders of a reference that stand for any: an ellipsis, in points or in one character, and the folder itself. */
const ANY_FOLDER = Object.freeze(["...", "…", "."]);

/**
 * The references an entry of a gap's evidence gives: of what stands before its first dash between white space, cut at
 * each ';', the first word of each piece, without what stands from its first ':' that no '/' follows, the number of a
 * line and of a column, and without a leading ./; where that does not begin with '#', ends in a point and letters or
 * digits, and is no address of the web.
 * @param {string} evidence
 * @returns {readonly string[]}
 */
function referencesIn(evidence) {
  const [head = ""] = evidence.split(DASH);
  return head
    .split(";")
    .map((piece) => (piece.trim().split(WHITE_SPACE)[0] ?? "").replace(AFTER_COLON, "").replace(LEADING_HERE, ""))
    .filter((word) => FILE_REFERENCE.test(word) && !WEB_ADDRESS.test(word));
}

/**
 * The references of a Row: the paths of the board's test classes whose rows name it, then those its gap's evidence
 * names, each reference of a kind once.
 * @param {Model.Row} row
 * @param {Model.PlanBoard} model
 * @returns {readonly Pick<Model.Reached, "reference" | "how" | "changed">[]}  changed, that the change added or amended
 *   the class
 */
function referencesOf(row, model) {
  const lists = /** @type {const} */ (["added", "amended", "relevant"]);
  const classes = lists.flatMap((list) =>
    (model.tests?.[list] ?? []).flatMap(({ path, rows }) =>
      path !== undefined && rows.includes(row.id)
        ? [{ reference: path, how: /** @type {const} */ ("linked test class"), changed: list !== "relevant" }]
        : [],
    ),
  );
  const evidence = (row.gap?.evidence ?? [])
    .flatMap(referencesIn)
    .map((reference) => ({ reference, how: /** @type {const} */ ("gap evidence"), changed: false }));
  return eachOnce([...classes, ...evidence], ({ reference, how }) => `${how} ${reference}`);
}

/**
 * The deepest folder a record keeps whose path begins a path: the folder that holds a file, or the folder itself.
 * @param {ReadonlyMap<string, Model.Folder>} folders  every folder by its path
 * @param {string} path  as the record writes it
 * @returns {string | undefined}  the folder's path; undefined where none begins it, as for a file at the root
 */
export function deepestIn(folders, path) {
  for (let length = path.length; length > 0; length -= 1) {
    const begun = path.slice(0, length);
    if (begun !== AT_ROOT && folders.has(begun)) {
      return begun;
    }
  }
  return undefined;
}

/**
 * What finds a reference among the largest files and the folders of a record.
 * @param {readonly Model.ChangedFile[]} files  the largest files, each path once
 * @param {ReadonlyMap<string, Model.Folder>} folders  every folder by its path
 * @returns {{
 *   readonly filesNamed: (candidates: readonly string[]) => readonly Model.ChangedFile[];
 *   readonly deepest: (path: string) => string | undefined;
 * }}  filesNamed, the files a reference names, as it is written and then from the board's folder; deepest, the
 *   deepest folder the record keeps whose path begins a path
 */
function finderOf(files, folders) {
  const byPath = new Map(files.map((file) => [file.path, file]));
  /** @type {Map<string, Model.ChangedFile[]>} */
  const byName = new Map();
  for (const file of files) {
    const name = file.path.slice(file.path.lastIndexOf("/") + 1);
    byName.set(name, [...(byName.get(name) ?? []), file]);
  }
  /** @param {readonly string[]} candidates */
  const filesNamed = (candidates) => {
    // 1 and 2: the same path, as written and then from the board's own folder.
    for (const candidate of candidates) {
      const same = byPath.get(candidate);
      if (same !== undefined) {
        return [same];
      }
    }
    // 3: the same name with the reference's folders in order along the file's path; 4: a bare name one file carries.
    const [written = ""] = candidates;
    const named = written.split("/");
    const name = named.pop() ?? "";
    const inOrder = named.filter((folder) => folder !== "" && !ANY_FOLDER.includes(folder));
    const found = (byName.get(name) ?? []).filter(({ path }) => {
      let met = 0;
      for (const folder of path.split("/").slice(0, -1)) {
        met += met < inOrder.length && folder === inOrder[met] ? 1 : 0;
      }
      return met === inOrder.length;
    });
    return inOrder.length > 0 || found.length === 1 ? found : [];
  };
  /** @param {string} path */
  const deepest = (path) => deepestIn(folders, path);
  return { filesNamed, deepest };
}

/**
 * What a Row's references find in a change, by the first of these that holds: the same path as one of the largest
 * files; the same path from the board's own folder; the same name with the reference's folders in order along the
 * file's path, an ellipsis or a point standing for any; a bare name where one file alone carries it; else, for a class
 * the change added or amended and for evidence, the deepest folder the record keeps whose path begins the reference,
 * as it is written, where a bare name is in none, and then from the board's folder; else nothing, so that a class that
 * is only relevant and is not among the largest files is left out.
 * @param {Model.Row} row
 * @param {Model.PlanBoard} model
 * @param {string} folder  the board's own folder
 * @param {ReturnType<typeof finderOf>} finder
 * @returns {readonly Model.Reached[]}
 */
function reachOf(row, model, folder, { filesNamed, deepest }) {
  /**
   * @param {ReturnType<typeof referencesOf>[number]} named
   * @returns {readonly Model.Reached[]}
   */
  const reached = ({ reference, how, changed }) => {
    const candidates = reference.startsWith(`${folder}/`) ? [reference] : [reference, `${folder}/${reference}`];
    const found = filesNamed(candidates);
    if (found.length > 0) {
      return found.map(({ path }) => {
        const within = deepest(path);
        const held = within === undefined ? {} : { folder: within };
        return Object.freeze({ reference, how, file: path, ...held, changed: true });
      });
    }
    if (!changed && how !== "gap evidence") {
      return [];
    }
    const [within] = candidates.flatMap((candidate) => {
      const kept = candidate.includes("/") ? deepest(candidate) : undefined;
      return kept === undefined ? [] : [kept];
    });
    return within === undefined ? [] : [Object.freeze({ reference, how, folder: within, changed })];
  };
  return Object.freeze(referencesOf(row, model).flatMap(reached));
}
//endregion

//region The lines of a board
/**
 * The Rows that reach each folder and each file: a file's, those whose reference found it; a folder's, those with a
 * file below it, or a folder below it or above it; the root's own, those with a file that has no folder.
 * @param {ReadonlyMap<string, readonly Model.Reached[]>} reach  by Row id, in the order of the board's Rows
 * @param {ReadonlyMap<string, Model.Folder>} folders
 * @returns {Pick<Model.Lined, "byFolder" | "byFile">}
 */
function rowsReaching(reach, folders) {
  /** @type {Map<string, string[]>} */
  const byFolder = new Map();
  /** @type {Map<string, string[]>} */
  const byFile = new Map();
  /** @param {Map<string, string[]>} map @param {string} path @param {string} id */
  const add = (map, path, id) => {
    const held = map.get(path);
    if (held === undefined) {
      map.set(path, [id]);
    } else if (held.at(-1) !== id) {
      held.push(id);
    }
  };
  const paths = [...folders.keys()].filter((path) => path !== AT_ROOT).sort(byCodeUnits);
  /** @param {string} path @param {string} id */
  const addAbove = (path, id) => {
    for (let length = path.length; length > 0; length -= 1) {
      const begun = path.slice(0, length);
      if (begun !== AT_ROOT && folders.has(begun)) {
        add(byFolder, begun, id);
      }
    }
  };
  /** @param {string} path @param {string} id */
  const addBelow = (path, id) => {
    // The paths that begin with one stand together in the order of their code units, from the first that is not
    // before it.
    let low = 0;
    let high = paths.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (byCodeUnits(paths[middle] ?? "", path) < 0) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    for (let at = low; paths[at]?.startsWith(path) === true; at += 1) {
      add(byFolder, paths[at] ?? "", id);
    }
  };
  for (const [id, reached] of reach) {
    for (const { file, folder } of reached) {
      if (file !== undefined) {
        add(byFile, file, id);
        addAbove(file, id);
        if (!file.includes("/")) {
          add(byFolder, AT_ROOT, id);
        }
      }
      if (folder !== undefined) {
        addAbove(folder, id);
        addBelow(folder, id);
      }
    }
  }
  return { byFolder, byFile };
}

/**
 * The lines a board's change touched, as they are drawn.
 * @param {Model.PlanBoard} model
 * @param {Model.References} refs  where the board's addresses are read from
 * @returns {Model.Lined | undefined}  undefined on a tracking board, and where the board's record holds none
 */
export function linesOf(model, refs) {
  const record = model.asBuilt?.footprint;
  if (model.tracking || record === undefined) {
    return undefined;
  }
  const root = rootOf(record);
  const folders = foldersOf(root);
  const files = eachOnce(record.largest, ({ path }) => path);
  const finder = finderOf(files, folders);
  const reach = new Map(
    model.rows.flatMap((row) => {
      const reached = reachOf(row, model, refs.folder, finder);
      return reached.length === 0 ? [] : [/** @type {const} */ ([row.id, reached])];
    }),
  );
  return Object.freeze({ record, root, folders, files, reach, ...rowsReaching(reach, folders) });
}

/**
 * The Rows a folder or a file of the change reaches.
 * @param {Model.Lined} lines
 * @param {string} path  a folder's, as the record writes it, ./ for the files at the root; else a file's
 * @returns {readonly string[]}  Row ids, in the order of the board's Rows
 */
export function rowsAt(lines, path) {
  const isFolder = path === AT_ROOT || lines.folders.has(path);
  return (isFolder ? lines.byFolder.get(path) : lines.byFile.get(path)) ?? [];
}
//endregion
