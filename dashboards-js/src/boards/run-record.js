// The record of a run, read and checked: its timed visits to its steps, how many have no time, its Rows and their
// as-built states, its Quality Reviews and when it merged. The readers depend on no repository, so every board that
// holds a run reads it here. null, an empty string and white space alone read as left out; a list the record leaves
// out is empty and its count of untimed visits is 0. Every reader is pure but for the faults it gathers, and throws for
// no JSON value.
import { formatStamp } from "./calendar.js";
import { AS_BUILT } from "./looks.js";
import { FINDING_KINDS, FINDING_SEVERITIES } from "./names.js";
import {
  countFrom,
  countsOf,
  isName,
  isObject,
  made,
  modelled,
  objectOf,
  onceBy,
  readMoment,
  readName,
  readStamp,
  readText,
  wrongForm,
} from "./reading.js";

/** @import { Reader } from "./reading.js" */
/** @import { Counts, Review, Run, Visit } from "./types.js" */

/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);
const readNumber = countFrom(1);

//region Counts by name
const readFindings = countsOf(FINDING_KINDS);
const readSeverities = countsOf(FINDING_SEVERITIES);
const readStates = countsOf(Object.keys(AS_BUILT));

/**
 * Reads the as-built states of a run's Rows with their counts: each name enters an element's key.
 * @type {Reader<Counts>}
 */
function readAsBuilt(value, path, found) {
  const counts = readStates(value, path, found);
  for (const name of isObject(value) ? Object.keys(value) : []) {
    if (!isName(name)) {
      wrongForm("under a name without white space, '/' or '#'", name, [...path, name], found);
    }
  }
  return counts;
}
//endregion

//region Reviews
const readReview = made(
  objectOf(
    {
      pass: readNumber,
      verdict: readText,
      route: readText,
      inPlace: readText,
      findings: readFindings,
      severity: readSeverities,
    },
    ["pass"],
  ),
  (read) => /** @type {Review} */ (modelled({ findings: NONE, severity: NONE, ...read })),
);

/**
 * Reads a list of Quality Reviews, each known by its number and taken once.
 * @type {Reader<readonly Review[]>}
 */
export const readReviews = onceBy(readReview, ({ pass }) => (pass === undefined ? undefined : [String(pass), "pass"]));
//endregion

//region The run
const readVisit = made(
  objectOf(
    { step: readName, label: readText, family: readText, shade: readCount, from: readStamp, to: readStamp },
    ["step", "from", "to"],
  ),
  (read, path, found) => {
    if (read.from !== undefined && read.to !== undefined && read.to < read.from) {
      wrongForm("no earlier than its from", formatStamp(read.to), [...path, "to"], found);
    }
    return /** @type {Visit} */ (modelled(read));
  },
);
const readVisits = onceBy(readVisit, ({ step, from }) =>
  step === undefined || from === undefined ? undefined : [`${step}/${formatStamp(from)}`, "step"],
);

/**
 * Reads the record of a run. A visit is known by its step and its start and taken once, and ends no earlier than it
 * begins.
 * @type {Reader<Run>}
 */
export const readRun = made(
  objectOf({
    visits: readVisits,
    untimed: readCount,
    rows: readCount,
    asBuilt: readAsBuilt,
    qa: readReviews,
    merged: readMoment,
  }),
  (read) => /** @type {Run} */ (modelled({ visits: NONE, untimed: 0, asBuilt: NONE, qa: NONE, ...read })),
);
//endregion
