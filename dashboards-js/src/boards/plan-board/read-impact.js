// The reading of the consequences of a change, the block impact of an issue's board: the release it asks for, the
// entries of its four sections, how they changed from the plan's, those of a tracking issue's units, and what the ABI
// dumps say. A field the board does not show is left unread, whatever it holds; only true counts as a flag, and a
// count of 0 is a count. A name no table knows is no fault here: what is derived of the consequences says how it
// reads. Every reader here is pure but for the list it gathers into, and throws for no JSON value.
import { countFrom, listOf, made, objectOf, pairsOf, present, readFlag, readText, wrongType } from "../reading.js";

/** @import { Reader } from "../reading.js" */
/** @import * as Model from "./types.js" */

/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);
const readTexts = listOf(readText);

//region Values
/**
 * Reads a count that the data writes as a number or as the list of what is counted: a list counts its entries that
 * read as a text, one that is left out passed over. A value that is neither is a field-type; a number below 0 or not
 * whole is a field-form; an entry of a list that is no text is a field-type at it.
 * @type {Reader<number>}
 */
export function readCountOrList(value, path, found) {
  if (!present(value)) {
    return undefined;
  }
  if (Array.isArray(value)) {
    return readTexts(value, path, found)?.length;
  }
  return typeof value === "number"
    ? readCount(value, path, found)
    : wrongType("a number or a list", value, path, found);
}

/**
 * Reads a text without the white space at its ends.
 * @type {Reader<string>}
 */
const readTrimmed = made(readText, (text) => text.trim());
//endregion

//region The release and the entries
/** @type {Reader<Model.Release>} */
const readRelease = made(
  objectOf({
    bump: readText,
    version: readText,
    note: readText,
    unreleased: readFlag,
    nothingPublished: readFlag,
    rides: readTrimmed,
    first: readTrimmed,
  }),
  (release) =>
    Object.freeze({
      ...release,
      unreleased: release.unreleased ?? false,
      nothingPublished: release.nothingPublished ?? false,
    }),
);

/** What every entry of a section may carry. */
const EFFECT = Object.freeze({ system: readText, summary: readText, link: readText, compat: readText });

/** @type {Reader<readonly Model.Party[]>} */
const readDownstream = listOf(objectOf({ who: readText, kind: readText, effect: readText, ...EFFECT }));
/** @type {Reader<readonly Model.Adaptation[]>} */
const readAdaptation = listOf(objectOf({ who: readText, need: readText, ...EFFECT }));
/** @type {Reader<readonly Model.ApiChange[]>} */
const readApi = listOf(
  objectOf({ surface: readText, change: readText, tier: readText, extendTier: readText, ...EFFECT }),
);
/** @type {Reader<readonly Model.Migration[]>} */
const readConversion = listOf(objectOf({ what: readText, link: readText, compat: readText }));

/** @type {Reader<readonly Model.ImpactChange[]>} */
const readChanges = listOf(
  made(
    objectOf({
      what: readText,
      why: readText,
      when: readText,
      ref: readText,
      system: readText,
      entry: readText,
      unit: readText,
      none: readFlag,
    }),
    (change) => Object.freeze({ ...change, none: change.none ?? false }),
  ),
);

/**
 * Whether the consequences are those of the build: by the basis as-built alone.
 * @param {string | undefined} basis
 * @returns {boolean}
 */
function isReconciled(basis) {
  return basis === "as-built";
}

/** @type {Reader<Model.UnitImpact>} */
const readUnit = made(
  objectOf({
    unit: readText,
    basis: readText,
    summary: readText,
    release: readRelease,
    compat: readText,
    source: readText,
    link: readText,
    changes: readChanges,
  }),
  ({ basis, ...unit }) => Object.freeze({ ...unit, reconciled: isReconciled(basis), changes: unit.changes ?? NONE }),
);
//endregion

//region The ABI dumps
/** The figures of a dump that is not there. */
const NO_FIGURES = Object.freeze({ lines: 0, classes: 0, members: 0 });

/** @type {Reader<Model.DumpFigures>} */
const readFigures = made(objectOf({ lines: readCount, classes: readCount, members: readCount }), (figures) =>
  Object.freeze({ ...NO_FIGURES, ...figures }),
);

/** @type {Reader<readonly Model.Move[]>} */
const readMoves = listOf(
  made(objectOf({ path: readText, classes: readCountOrList, members: readCountOrList }), (move) =>
    Object.freeze({ ...move, classes: move.classes ?? 0, members: move.members ?? 0 }),
  ),
);

/**
 * Reads a class that supplies an interface or an abstract class. One with no name is left out.
 * @type {Reader<Model.Seam["implementations"][number]>}
 */
const readImplementation = made(
  objectOf({ name: readText, nested: readFlag, isNew: readFlag }),
  ({ name, nested = false, isNew = false }) =>
    name === undefined ? undefined : Object.freeze({ name, nested, isNew }),
);

/**
 * Reads a new interface or abstract class of a dump. One with no name is left out.
 * @type {Reader<Model.Seam>}
 */
const readSeam = made(
  objectOf({
    name: readText,
    kind: readText,
    members: readCountOrList,
    implementations: listOf(readImplementation),
    takenBy: readTexts,
    returnedBy: readTexts,
  }),
  ({ name, ...seam }) =>
    name === undefined
      ? undefined
      : Object.freeze({
          ...seam,
          name,
          members: seam.members ?? 0,
          implementations: seam.implementations ?? NONE,
          takenBy: seam.takenBy ?? NONE,
          returnedBy: seam.returnedBy ?? NONE,
        }),
);

/** @type {Reader<Model.AbiDump>} */
const readDump = made(
  objectOf({
    path: readText,
    changed: readFlag,
    before: readFigures,
    after: readFigures,
    classes: objectOf({ added: readTexts, removed: readCountOrList }),
    members: objectOf({ added: readCountOrList, removed: readCountOrList }),
    addedKinds: pairsOf(readCount),
    seams: listOf(readSeam),
    moved: objectOf({ in: readMoves, out: readMoves }),
  }),
  ({ classes, members, moved, ...dump }) =>
    Object.freeze({
      ...dump,
      changed: dump.changed ?? false,
      before: dump.before ?? NO_FIGURES,
      after: dump.after ?? NO_FIGURES,
      classes: Object.freeze({ added: classes?.added ?? NONE, removed: classes?.removed ?? 0 }),
      members: Object.freeze({ added: members?.added ?? 0, removed: members?.removed ?? 0 }),
      addedKinds: dump.addedKinds ?? NONE,
      seams: dump.seams ?? NONE,
      moved: Object.freeze({ in: moved?.in ?? NONE, out: moved?.out ?? NONE }),
    }),
);

/**
 * Reads what the ABI dumps say. A block with no list of dumps reads as none; an empty list is a record of no dump. A
 * new interface of a dump with no name is left out, and so is an implementation of one with no name.
 * @type {Reader<Model.AbiDumps>}
 */
const readDumps = made(
  objectOf({ computed: objectOf({ base: readText, merge: readText }), dumps: listOf(readDump) }),
  ({ computed, dumps }) => (dumps === undefined ? undefined : Object.freeze({ ...computed, dumps })),
);
//endregion

//region The block
/**
 * Reads the consequences of a change. A value that is no object is a field-type, and so is each field of another JSON
 * type than its own; a count below 0 or not whole is a field-form. A new interface of a dump with no name is left out,
 * and so is an implementation of one with no name.
 * @type {Reader<Model.Impact>}
 */
export const readImpact = made(
  objectOf({
    basis: readText,
    summary: readText,
    none: readText,
    source: readText,
    link: readText,
    release: readRelease,
    downstream: readDownstream,
    adaptation: readAdaptation,
    api: readApi,
    conversion: readConversion,
    changes: readChanges,
    units: listOf(readUnit),
    dump: readDumps,
  }),
  ({ basis, ...impact }) =>
    Object.freeze({
      ...impact,
      reconciled: isReconciled(basis),
      downstream: impact.downstream ?? NONE,
      adaptation: impact.adaptation ?? NONE,
      api: impact.api ?? NONE,
      conversion: impact.conversion ?? NONE,
      changes: impact.changes ?? NONE,
      units: impact.units ?? NONE,
    }),
);
//endregion
