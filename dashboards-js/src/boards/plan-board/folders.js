// The lines a change touched, folder by folder, as an issue's board draws them: one ShareBar for each level of
// folders, each folder that holds folders a Disclosure with the bar of its own level, and the largest files as a list;
// twice, without the generated boards and with them, behind a Switch, each side with keys of its own. And the
// inspector's entries of a folder and of a file, and a Row's files in the change in its entry. A folder and a file
// choose the Rows they reach with themselves. Every function here is pure.
import { select } from "../../elements/actions.js";
import {
  Chip,
  CodeLabel,
  Disclosure,
  Group,
  Label,
  Panel,
  Row,
  ShareBar,
  Switch,
  Text,
} from "../../elements/elements.js";
import { wrap } from "../../elements/placements.js";
import { known } from "../looks.js";
import { captionOf, cellOf, factGroup, headed, keyPart, kept, lineOf } from "../parts.js";
import { systemOf, systemTone } from "../systems.js";
import { counted, joined } from "../words.js";
import { disclosed, rowName } from "./entry-parts.js";
import { COUNTED, FILE_KINDS, countedIn, deepestIn, folderTone, foldersIn, rowsAt } from "./footprint.js";
import { legendsOf } from "./legends.js";
import { fileKey, folderKey, rowKey } from "./references.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */

/** Every kind of file, the generated boards among them, in the order they are drawn. */
const EVERY_KIND = Object.freeze(Object.keys(FILE_KINDS));
/** The kinds a system can own, and build files: with none of them changed, a change landed documents and boards. */
const BUILT_KINDS = Object.freeze(["code", "tests", "dump", "build"]);
/** What is said of a folder that a class the change added or amended stands under. */
const CHANGED = "; the class is one the change added or amended";
/** The two sides of the Switch, each with the kinds it counts. */
const SIDES = Object.freeze(
  /** @type {const} */ ([
    ["without", COUNTED],
    ["with", EVERY_KIND],
  ]),
);

//region Words and choices
/**
 * A count of lines.
 * @param {number} count
 * @returns {string}
 */
function linesWords(count) {
  return counted(count, "line");
}

/**
 * A kind of file in words.
 * @param {string | undefined} kind
 * @returns {string | undefined}  another kind by its own word; undefined for none
 */
function kindWords(kind) {
  const name = known(FILE_KINDS, kind);
  return name === undefined ? kind : FILE_KINDS[name];
}

/**
 * The lines added and removed, as figures.
 * @param {{ readonly add: number; readonly del: number }} lines
 * @returns {string}
 */
function changeWords({ add, del }) {
  return `+${add} −${del}`;
}

/**
 * The Rows of some ids, in the order of the board's Rows.
 * @param {readonly string[]} ids
 * @param {Model.Board} board
 * @returns {readonly Model.Row[]}
 */
function rowsOf(ids, { model }) {
  return model.rows.filter(({ id }) => ids.includes(id));
}

/**
 * What a folder chooses: itself, and the Rows it reaches.
 * @param {string} path
 * @param {Model.Lined} lines
 * @param {Model.Board} board
 * @returns {{ readonly subject: string; readonly action: Types.SelectAction }}
 */
function folderChoice(path, lines, board) {
  const subject = folderKey(path);
  const rows = rowsOf(rowsAt(lines, path), board).map((row) => rowKey(row, board.place));
  return { subject, action: select({ keys: [subject, ...rows] }) };
}

/**
 * What a file chooses: itself, the deepest folder the record keeps that holds it, and the Rows it reaches.
 * @param {string} path
 * @param {Model.Lined} lines
 * @param {Model.Board} board
 * @returns {{ readonly subject: string; readonly action: Types.SelectAction }}
 */
function fileChoice(path, lines, board) {
  const subject = fileKey(path);
  const folder = deepestIn(lines.folders, path);
  const rows = rowsOf(rowsAt(lines, path), board).map((row) => rowKey(row, board.place));
  return {
    subject,
    action: select({ keys: [subject, ...(folder === undefined ? [] : [folderKey(folder)]), ...rows] }),
  };
}
//endregion

//region A side
/**
 * The ShareBar of one level of folders: a part for each folder shown, and one for the own files of the folder that
 * holds them, where those changed a line, without which the parts would be shares of less than the folder.
 * @param {string} at  the key of what holds the bar
 * @param {readonly Model.Shown[]} folders  one or more
 * @param {number} own  the lines of the holder's own files; 0 at the top, where the files at the root are a folder
 * @param {readonly string[]} kinds  the kinds counted
 * @param {Model.Board} board
 * @returns {Types.ShareBarElement}
 */
function levelBar(at, folders, own, kinds, { model }) {
  return ShareBar({
    key: `${at}/bar`,
    parts: [
      ...folders.map(({ folder, label, lines }) => ({
        key: `${at}/bar/folder/${keyPart(folder.path)}`,
        value: lines,
        text: `${label}: ${linesWords(lines)}`,
        tone: folderTone(folder, kinds, model),
      })),
      ...(own > 0
        ? [
            {
              key: `${at}/bar/own`,
              value: own,
              text: `its own files: ${linesWords(own)}`,
              tone: /** @type {const} */ ("background"),
            },
          ]
        : []),
    ],
  });
}

/**
 * A folder of a side: with a folder shown in it, a Disclosure of its Chip, the bar of its level and its folders, each
 * the same again; with none, a line of its Chip and its lines.
 * @param {string} side  the side's key
 * @param {Model.Shown} shown
 * @param {readonly string[]} kinds  the kinds counted
 * @param {Model.Lined} lines
 * @param {Model.Board} board
 * @returns {Types.BoardElement}
 */
function folderPart(side, shown, kinds, lines, board) {
  const { folder, folders, label, own } = shown;
  const key = `${side}/folder/${keyPart(folder.path)}`;
  const chip = Chip({ key: `${key}/chip`, ...folderChoice(folder.path, lines, board), text: folder.path });
  if (folders.length === 0) {
    return Group({
      key,
      place: wrap(),
      children: [chip, Text({ key: `${key}/lines`, text: linesWords(shown.lines) })],
    });
  }
  return Disclosure({
    key,
    text: `${label} · ${linesWords(shown.lines)}`,
    children: [
      chip,
      levelBar(key, folders, own, kinds, board),
      ...folders.map((inner) => folderPart(side, inner, kinds, lines, board)),
    ],
  });
}

/**
 * The files a side lists: the largest files of the kinds it counts.
 * @param {Model.Lined} lines
 * @param {readonly string[]} kinds
 * @returns {readonly Model.ChangedFile[]}
 */
function listedIn(lines, kinds) {
  return lines.files.filter(({ kind }) => kind !== undefined && kinds.includes(kind));
}

/**
 * The largest files of a side: how many stand and what the rest hold, and a Row for each, which chooses it.
 * @param {string} side  the side's key
 * @param {readonly string[]} kinds  the kinds counted
 * @param {Model.Lined} lines
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement}
 */
function filesPart(side, kinds, lines, board) {
  const { files, record } = lines;
  const { rest } = record;
  const listed = listedIn(lines, kinds);
  const key = `${side}/files`;
  const words =
    rest.files === 0
      ? "every file of the change is named"
      : `of the ${files.length} largest; the other ${counted(rest.files, "file")}, ${changeWords(rest)} lines, ` +
        "summed in their folders";
  return Disclosure({
    key,
    text: `${rest.files === 0 ? "The files" : "The largest files"} · ${listed.length} of the kinds counted`,
    children: kept([
      captionOf(`${key}/rest`, words),
      ...listed.map((file) => {
        const at = `${side}/file/${keyPart(file.path)}`;
        return Row({
          key: at,
          ...fileChoice(file.path, lines, board),
          text: file.path,
          children: kept([
            cellOf(`${at}/kind`, "Kind", [Text({ key: `${at}/kind/word`, text: FILE_KINDS[file.kind ?? ""] ?? "" })]),
            cellOf(`${at}/lines`, "Lines", [
              Text({ key: `${at}/lines/words`, text: file.binary ? "binary" : changeWords(file) }),
            ]),
          ]),
        });
      }),
    ]),
  });
}

/**
 * A side of the Switch: the bar of the top folders, each folder of them, and the largest files; or, where no line of
 * its kinds changed, that none did.
 * @param {string} key  the side's
 * @param {readonly string[]} kinds  the kinds it counts
 * @param {Model.Lined} lines
 * @param {Model.Board} board
 * @returns {Types.GroupElement}
 */
function sideOf(key, kinds, lines, board) {
  const top = foldersIn(lines.root, kinds);
  if (top.length === 0) {
    return Group({
      key,
      children: [Text({ key: `${key}/none`, text: "No line of the kinds counted here changed." })],
    });
  }
  return Group({
    key,
    children: [
      levelBar(key, top, 0, kinds, board),
      ...top.map((shown) => folderPart(key, shown, kinds, lines, board)),
      filesPart(key, kinds, lines, board),
    ],
  });
}
//endregion

//region The Panel
/**
 * What is said where the lines are not recorded: before the landing, that they are read at it; after it, and on a
 * board that was stopped, where none will be read, that they were not.
 * @param {Model.Board} board
 * @returns {string}
 */
function noneWords({ standing }) {
  return standing.landed || standing.stopped
    ? "Not recorded: the lines this change touched, folder by folder, were not read at its landing."
    : "The lines this change touches, folder by folder, are read from git when it lands.";
}

/**
 * The systems of the folders a side draws in a system's colour.
 * @param {readonly Model.Shown[]} folders
 * @param {readonly string[]} kinds
 * @param {Model.PlanBoard} model
 * @returns {readonly (string | undefined)[]}  their slugs
 */
function systemsIn(folders, kinds, model) {
  return folders.flatMap((shown) => {
    const tone = folderTone(shown.folder, kinds, model);
    const own = tone === "neutral" || tone === "strong-neutral" ? [] : [shown.folder.system];
    return [...own, ...systemsIn(shown.folders, kinds, model)];
  });
}

/**
 * The lines the change touched, folder by folder: what the change comes to, each kind of file with its files and its
 * lines, the folders without the generated boards and with them, and the Rows whose files are found here.
 * @param {string} key
 * @param {Model.Board} board
 * @returns {Types.PanelElement}  with its own words where no record stands
 */
export function foldersPart(key, board) {
  const { lines, model } = board;
  const text = "The lines this change touched";
  if (lines === undefined) {
    return Panel({ key, text, children: [Text({ key: `${key}/none`, text: noneWords(board) })] });
  }
  const { reach, record, root } = lines;
  const { totals } = record;
  const byKind = EVERY_KIND.flatMap((kind) => {
    const held = totals.byKind.find(([name]) => name === kind)?.[1];
    return held === undefined ? [] : [/** @type {const} */ ([kind, held])];
  });
  const isBuilt = byKind.some(([kind, { files }]) => BUILT_KINDS.includes(kind) && files > 0);
  const note =
    "No code, tests, ABI dump or build file changed in this repository: this change landed documents and boards only.";
  const [off, on] = SIDES.map(([name, kinds]) => sideOf(`${key}/${name}`, kinds, lines, board));
  const reached = rowsOf([...reach.keys()], board);
  const drawn = kept([
    Text({
      key: `${key}/lede`,
      text: "Where this change landed in the repository: each folder by the lines changed under it.",
    }),
    lineOf(`${key}/facts`, [
      Text({ key: `${key}/facts/files`, text: `${counted(totals.files, "file")} changed` }),
      Text({ key: `${key}/facts/lines`, text: `${changeWords(totals)} lines` }),
      Text({
        key: `${key}/facts/drawn`,
        text: `drawn: ${linesWords(countedIn(root, COUNTED))} of the kinds counted`,
      }),
    ]),
    isBuilt ? undefined : Text({ key: `${key}/note`, text: note }),
    lineOf(
      `${key}/kinds`,
      byKind.map(([kind, { add, del, files }]) =>
        factGroup(`${key}/kinds/${kind}`, FILE_KINDS[kind] ?? kind, [
          Text({ key: `${key}/kinds/${kind}/words`, text: joined([counted(files, "file"), linesWords(add + del)]) }),
        ]),
      ),
    ),
    Switch({
      key: `${key}/generated`,
      text: "Count the generated boards too",
      offChildren: kept([off]),
      onChildren: kept([on]),
    }),
    reached.length === 0
      ? undefined
      : lineOf(`${key}/rows`, [
          Text({
            key: `${key}/rows/words`,
            text: `Rows whose files are found here (${reached.length} of ${model.rows.length}):`,
          }),
          ...reached.map((row) => rowName(`${key}/rows/row/${row.id}`, row, board)),
        ]),
  ]);
  return Panel({
    key,
    text,
    children: [
      ...drawn,
      ...legendsOf(`${key}/legend`, drawn, ["systems", "lines"], {
        board,
        waitsOn: [],
        holds: [],
        systems: SIDES.flatMap(([, kinds]) => systemsIn(foldersIn(root, kinds), kinds, model)),
        display: "lines",
      }),
    ],
  });
}
//endregion

//region The inspector's entries
/**
 * Whose a folder or a file is: its system's name in its colour; for a folder of several systems, how many; for one
 * of which the record counts one system and names none, that files of it stand outside every system's paths; else
 * that it stands outside them.
 * @param {string} key
 * @param {{ readonly system?: string; readonly systems?: number }} owned
 * @param {Model.Board} board
 * @returns {Types.BoardElement}
 */
function ownerOf(key, { system: slug, systems = 0 }, { model }) {
  if (slug !== undefined) {
    const system = systemOf(model, slug);
    return Label({ key: `${key}/name`, tone: systemTone(system), text: system?.name ?? system?.slug ?? slug });
  }
  const outside = systems === 1 ? "one system, and files outside every system's paths" : undefined;
  const words = systems > 1 ? `${systems} systems` : (outside ?? "none: outside every system's paths");
  return Text({ key: `${key}/words`, text: words });
}

/**
 * The Rows a folder or a file reaches, by their names, each of which chooses its Row.
 * @param {string} key
 * @param {string} path
 * @param {Model.Lined} lines
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function reachedRows(key, path, lines, board) {
  const rows = rowsOf(rowsAt(lines, path), board);
  return headed(
    key,
    "Rows it reaches",
    rows.length === 0
      ? [Text({ key: `${key}/none`, text: "none found" })]
      : rows.map((row) => rowName(`${key}/row/${row.id}`, row, board)),
  );
}

/**
 * The folders and the files that are chosen somewhere: each folder a side draws and each file it lists, with the
 * folder a listed file chooses, and what a line of a Row's entry chooses, though no side draws it.
 * @param {Model.Lined} lines
 * @returns {{ readonly folders: ReadonlySet<string>; readonly files: ReadonlySet<string> }}  their paths
 */
function chosenIn(lines) {
  /** @type {Set<string>} */
  const folders = new Set();
  /** @type {Set<string>} */
  const files = new Set();
  /** @param {Model.Shown} shown */
  const walk = (shown) => {
    folders.add(shown.folder.path);
    shown.folders.forEach(walk);
  };
  for (const [, kinds] of SIDES) {
    const top = foldersIn(lines.root, kinds);
    top.forEach(walk);
    for (const { path } of top.length === 0 ? [] : listedIn(lines, kinds)) {
      files.add(path);
    }
  }
  for (const reached of lines.reach.values()) {
    for (const { file, folder } of reached) {
      if (file !== undefined) {
        files.add(file);
      } else if (folder !== undefined) {
        folders.add(folder);
      }
    }
  }
  for (const path of files) {
    const folder = deepestIn(lines.folders, path);
    if (folder !== undefined) {
      folders.add(folder);
    }
  }
  return { folders, files };
}

/**
 * The inspector's entries of the folders and of the files of the change that something on the board chooses, each
 * once: a folder with its size, its lines by kind, whose it is and the Rows it reaches; a file with its lines and its
 * kind, whose it is and the Rows.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  the folders, then the files; none where no lines are recorded
 */
export function folderEntries(board) {
  const { lines } = board;
  if (lines === undefined) {
    return [];
  }
  const chosen = chosenIn(lines);
  const folders = [...lines.folders.values()]
    .filter(({ path }) => chosen.folders.has(path))
    .map((folder) => {
      const key = `about/folder/${keyPart(folder.path)}`;
      const kinds = EVERY_KIND.flatMap((kind) => {
        const count = countedIn(folder, [kind]);
        return count === 0 ? [] : [Text({ key: `${key}/kinds/${kind}`, text: `${FILE_KINDS[kind]}: ${count}` })];
      });
      return Object.freeze({
        subject: folderKey(folder.path),
        text: folder.path === "./" ? "Files at the root" : folder.path,
        children: Object.freeze(
          kept([
            Text({
              key: `${key}/size`,
              text: joined([counted(folder.files, "file"), `${changeWords(folder)} lines`]),
            }),
            headed(`${key}/kinds`, "Lines by kind", kinds),
            factGroup(`${key}/systems`, "systems", [ownerOf(`${key}/systems`, folder, board)]),
            reachedRows(`${key}/rows`, folder.path, lines, board),
          ]),
        ),
      });
    });
  const files = lines.files
    .filter(({ path }) => chosen.files.has(path))
    .map((file) => {
      const key = `about/file/${keyPart(file.path)}`;
      const size = file.binary ? "a binary file: no lines counted" : `${changeWords(file)} lines`;
      return Object.freeze({
        subject: fileKey(file.path),
        text: file.path,
        children: Object.freeze(
          kept([
            Text({ key: `${key}/size`, text: joined([size, kindWords(file.kind)]) }),
            factGroup(`${key}/system`, "system", [ownerOf(`${key}/system`, file, board)]),
            reachedRows(`${key}/rows`, file.path, lines, board),
          ]),
        ),
      });
    });
  return Object.freeze([...folders, ...files]);
}
//endregion

//region A Row's files
/**
 * A Row's files in the change, in its entry: for each of its references that found something, how it was given, the
 * reference, and the file among the largest it found, or the folder it stands under, each of which chooses itself
 * alone.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement | undefined}  undefined where no lines are recorded, and for a Row that reaches
 *   none
 */
export function rowFilesPart(key, row, board) {
  const { lines } = board;
  const reached = lines?.reach.get(row.id) ?? [];
  if (reached.length === 0) {
    return undefined;
  }
  /** @param {string} subject  @returns what chooses a file or a folder by itself */
  const alone = (subject) => ({ subject, action: select({ keys: [subject] }) });
  return disclosed(
    key,
    `Its files in the change · ${reached.length}`,
    reached.map(({ changed, file, folder, how, reference }, index) => {
      const at = `${key}/${index + 1}`;
      const found =
        file !== undefined
          ? [
              Text({ key: `${at}/where`, text: "a file among the largest:" }),
              CodeLabel({ key: `${at}/file`, ...alone(fileKey(file)), text: file }),
            ]
          : [
              Text({ key: `${at}/where`, text: "under" }),
              folder === undefined
                ? undefined
                : CodeLabel({ key: `${at}/folder`, ...alone(folderKey(folder)), text: folder }),
              Text({ key: `${at}/after`, text: `, a folder this change touched${changed ? CHANGED : ""}` }),
            ];
      return lineOf(at, [
        captionOf(`${at}/how`, how),
        CodeLabel({ key: `${at}/reference`, text: reference }),
        ...found,
      ]);
    }),
  );
}
//endregion
