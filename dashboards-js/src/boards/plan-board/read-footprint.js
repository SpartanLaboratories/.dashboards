// The reading of the lines a change touched, folder by folder, the block asBuilt.footprint of an issue's board: its
// totals with those of each kind of file, its tree of folders, its largest files and the sum of the files it does not
// name. The record stands only whole: with its totals by kind, its tree, its largest files or its rest missing, it
// reads as none. A kind of file is named in free text, and no name is refused. Folders nested deeper than a board's
// tree goes are a tree-depth. Every reader here is pure but for the list it gathers into, and throws for no JSON value.
import { MAX_LEVELS, countFrom, listOf, made, objectOf, pairsOf, readFlag, readText } from "../reading.js";

/** @import { Reader } from "../reading.js" */
/** @import * as Model from "./types.js" */

/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);

//region Lines
/** The readers of the files changed and of the lines added and removed in them. */
const LINES = Object.freeze({ files: readCount, add: readCount, del: readCount });

/**
 * The files and the lines of what was read, 0 for each that is left out.
 * @param {Partial<Model.Lines>} read
 * @returns {Model.Lines}  not frozen
 */
function linesOf({ files = 0, add = 0, del = 0 }) {
  return { files, add, del };
}

/** @type {Reader<Model.Lines>} */
const readLines = made(objectOf(LINES), (lines) => Object.freeze(linesOf(lines)));
//endregion

//region Folders and files
/**
 * The reader of the folders at a level, those they hold among them. A folder with no path is left out. A list below
 * the most levels that holds an entry is a tree-depth at it, and is not read.
 * @param {number} level  1 for the top folders
 * @returns {Reader<readonly Model.Folder[]>}
 */
function foldersAt(level) {
  return (value, path, found) => {
    if (level > MAX_LEVELS && Array.isArray(value) && value.length > 0) {
      found.push({ rule: "tree-depth", path, message: `must nest no deeper than ${MAX_LEVELS} levels` });
      return undefined;
    }
    const fields = {
      path: readText,
      ...LINES,
      kinds: pairsOf(readCount),
      system: readText,
      systems: readCount,
      children: foldersAt(level + 1),
    };
    const readFolder = made(objectOf(fields), ({ path: name, ...folder }) =>
      name === undefined
        ? undefined
        : Object.freeze({
            ...folder,
            ...linesOf(folder),
            path: name,
            kinds: folder.kinds ?? NONE,
            children: folder.children ?? NONE,
          }),
    );
    return listOf(readFolder)(value, path, found);
  };
}

/**
 * Reads the largest files. A file with no path is left out.
 * @type {Reader<readonly Model.ChangedFile[]>}
 */
const readLargest = listOf(
  made(
    objectOf({ path: readText, add: readCount, del: readCount, bin: readFlag, kind: readText, system: readText }),
    ({ path, add = 0, del = 0, bin = false, ...file }) =>
      path === undefined ? undefined : Object.freeze({ ...file, path, add, del, binary: bin }),
  ),
);
//endregion

//region The block
/**
 * Reads the lines a change touched, folder by folder: undefined, with no fault, for a record that is not whole. A
 * value that is no object is a field-type, and so is each field of another JSON type than its own; a count below 0 or
 * not whole is a field-form; folders nested deeper than 32 levels are a tree-depth.
 * @type {Reader<Model.Footprint>}
 */
export const readFootprint = made(
  objectOf({
    computed: objectOf({ base: readText, merge: readText }),
    totals: objectOf({ ...LINES, byKind: pairsOf(readLines) }),
    tree: foldersAt(1),
    largest: readLargest,
    rest: readLines,
  }),
  ({ computed, totals, tree, largest, rest }) => {
    const byKind = totals?.byKind;
    if (
      totals === undefined ||
      byKind === undefined ||
      tree === undefined ||
      largest === undefined ||
      rest === undefined
    ) {
      return undefined;
    }
    return Object.freeze({ ...computed, totals: Object.freeze({ ...linesOf(totals), byKind }), tree, largest, rest });
  },
);
//endregion
