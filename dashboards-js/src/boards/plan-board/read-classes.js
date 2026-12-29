// The reading of the test classes of a change, the block tests of an issue's board and of a unit: the classes the
// change added, amended and found relevant, each with its latest result; every other test, counted by module and by
// test set; and the names of the Rows of a unit's own board. A module and a test set under the others are named in
// free text, and no name is refused; a Row's id is a name. A field the board does not show is left unread. Every
// reader here is pure but for the list it gathers into, and throws for no JSON value.
import { countFrom, isObject, listOf, made, namedOf, objectOf, pairsOf, readMoment, readText } from "../reading.js";

/** @import { Reader } from "../reading.js" */
/** @import * as Model from "./types.js" */

/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);
const readNumber = countFrom(1);
const readDigits = made(readCount, String);

//region A class
/**
 * Reads the older code of a test set: a number, held as its digits, or a text.
 * @type {Reader<string>}
 */
function readLevel(value, path, found) {
  return typeof value === "number" ? readDigits(value, path, found) : readText(value, path, found);
}

/** @type {Reader<Model.TestResult>} */
const readResult = objectOf({
  state: readText,
  passed: readCount,
  failed: readCount,
  skipped: readCount,
  pass: readNumber,
  at: readMoment,
  note: readText,
});

/**
 * Reads the classes of one list. An entry that names no class is left out.
 * @type {Reader<readonly Model.TestClass[]>}
 */
const readClasses = listOf(
  made(
    objectOf({
      class: readText,
      module: readText,
      path: readText,
      stage: readText,
      testSet: readText,
      testLevel: readLevel,
      tests: readCount,
      rows: listOf(readText),
      result: readResult,
    }),
    ({ class: name, ...item }) =>
      name === undefined ? undefined : Object.freeze({ ...item, name, rows: item.rows ?? NONE }),
  ),
);
//endregion

//region Every other test
const readCounts = made(objectOf({ classes: readCount, tests: readCount }), (counts) =>
  Object.freeze({ ...counts, classes: counts.classes ?? 0 }),
);
const readClassCount = made(readCount, (classes) => Object.freeze({ classes }));

/**
 * Reads what a module holds of one test set: a count of classes, or the counts of its classes and of their tests. An
 * object with no count of classes counts 0.
 * @type {Reader<{ readonly classes: number; readonly tests?: number }>}
 */
function readCounted(value, path, found) {
  return isObject(value) ? readCounts(value, path, found) : readClassCount(value, path, found);
}
//endregion

//region The block
/**
 * Reads the test classes of a board or of a unit. A value that is no object is a field-type, and so is each field of
 * another JSON type than its own; a count below 0 or not whole is a field-form, and so are a review's number below 1
 * and a Row's id under rowNames that is no name. A class with no name is left out.
 * @type {Reader<Model.Tests>}
 */
export const readTests = made(
  objectOf({
    added: readClasses,
    amended: readClasses,
    relevant: readClasses,
    other: objectOf({ byModule: pairsOf(pairsOf(readCounted)) }),
    rowNames: namedOf(readText),
  }),
  ({ added = NONE, amended = NONE, relevant = NONE, other, rowNames = NONE }) =>
    Object.freeze({
      added,
      amended,
      relevant,
      ...(other?.byModule === undefined ? {} : { other: other.byModule }),
      rowNames,
    }),
);
//endregion
