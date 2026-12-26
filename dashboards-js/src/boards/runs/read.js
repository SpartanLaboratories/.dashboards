// The data of one repository's runs, of the schema work-board/1, read and checked into the model of types.js, or every
// problem of it: a whole document, or one that stands within another. What the boards of runs do not read is left
// unread, whatever it holds; null, an empty string and white space alone read as left out, save a dependency's
// locality, whose null says that none fits. A repository that is the data's own is left out of the model, so that an
// issue has one identity. The module is pure: it changes nothing of its argument and throws for no JSON value.
import { formatStamp } from "../calendar.js";
import { issueIdentity } from "../links.js";
import { FINDING_KINDS, FINDING_SEVERITIES } from "../names.js";
import {
  countFrom,
  countsOf,
  isName,
  isObject,
  listOf,
  made,
  modelled,
  objectOf,
  onceBy,
  present,
  readDocument,
  readFlag,
  readMoment,
  readName,
  readRepository,
  readStamp,
  readText,
  withOneOf,
  wrongForm,
} from "../reading.js";
import { AS_BUILT } from "./states.js";

/** @import { Reader } from "../reading.js" */
/** @import * as Model from "./types.js" */

/** The schema name a repository's data carries. */
export const WORK_BOARD_SCHEMA = "work-board/1";
/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);
const readNumber = countFrom(1);

//region Strings of a form
/**
 * Reads a dependency's locality: null as null, which says that none fits, and any string as it is written, such as
 * local-repository, or external-<name> as in external-example.
 * @type {Reader<string | null>}
 */
function readLocality(value, path, found) {
  return value === null ? null : readText(value, path, found);
}

const readFindings = countsOf(FINDING_KINDS);
const readSeverities = countsOf(FINDING_SEVERITIES);
const readStates = countsOf(Object.keys(AS_BUILT));

/**
 * Reads the as-built states of a run's Rows with their counts: each name enters an element's key.
 * @type {Reader<Model.Counts>}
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

//region The document
/**
 * What gives an entry its identity by its issue: the issue's number, and its repository where it is another than the
 * board's.
 * @param {string} own  the board's own repository
 * @returns {(entry: { readonly issue?: number; readonly repo?: string }) => readonly [string, string] | undefined}
 */
function byIssue(own) {
  return ({ issue, repo }) => (issue === undefined ? undefined : [issueIdentity(issue, repo, own), "issue"]);
}

/**
 * The reader of a repository's data.
 * @param {string} own  the repository whose data it is, "" where it could not be read; the model leaves it out wherever
 *   the data names it
 * @returns {Reader<Model.WorkBoard>}
 */
export function workBoardReader(own) {
  /** @type {Reader<string>} */
  const readOther = (value, path, found) => {
    const repo = readRepository(value, path, found);
    return repo === own ? undefined : repo;
  };
  // Any text says that the issue spans others; what it says is not kept.
  const readSpans = made(readText, () => true);
  const ofIssue = byIssue(own);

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
    (read) => /** @type {Model.Review} */ (modelled({ findings: NONE, severity: NONE, ...read })),
  );
  const readReviews = onceBy(readReview, ({ pass }) => (pass === undefined ? undefined : [String(pass), "pass"]));

  const readVisit = made(
    objectOf(
      { step: readName, label: readText, family: readText, shade: readCount, from: readStamp, to: readStamp },
      ["step", "from", "to"],
    ),
    (read, path, found) => {
      if (read.from !== undefined && read.to !== undefined && read.to < read.from) {
        wrongForm("no earlier than its from", formatStamp(read.to), [...path, "to"], found);
      }
      return /** @type {Model.Visit} */ (modelled(read));
    },
  );
  const readVisits = onceBy(readVisit, ({ step, from }) =>
    step === undefined || from === undefined ? undefined : [`${step}/${formatStamp(from)}`, "step"],
  );
  const readRun = made(
    objectOf({
      visits: readVisits,
      untimed: readCount,
      rows: readCount,
      asBuilt: readAsBuilt,
      qa: readReviews,
      merged: readMoment,
    }),
    (read) => /** @type {Model.Run} */ (modelled({ visits: NONE, untimed: 0, asBuilt: NONE, qa: NONE, ...read })),
  );

  const readBlockers = onceBy(
    withOneOf(objectOf({ issue: readNumber, repo: readOther, unit: readCount, slug: readName }), ["issue", "unit"]),
    ({ unit, ...issue }) => ofIssue(issue) ?? (unit === undefined ? undefined : [`unit-${unit}`, "unit"]),
  );
  const readUnit = made(
    objectOf({
      n: readCount,
      issue: readNumber,
      repo: readOther,
      slug: readName,
      name: readText,
      state: readText,
      step: readText,
      route: readText,
      blockedBy: readBlockers,
    }),
    (read) => /** @type {Model.Unit} */ (modelled({ blockedBy: NONE, ...read })),
  );
  const readUnitAtWork = withOneOf(readUnit, ["issue", "slug"]);
  const readChain = made(
    objectOf({
      total: readCount,
      landed: readCount,
      dropped: readCount,
      deferred: readCount,
      left: readCount,
      planned: readFlag,
      done: readFlag,
      closed: readFlag,
      current: onceBy(readUnitAtWork, ({ slug, ...unit }) =>
        ofIssue(unit) ?? (slug === undefined ? undefined : [`slug-${slug}`, "slug"]),
      ),
      next: readUnitAtWork,
      units: onceBy(withOneOf(readUnit, ["issue", "n"]), ({ n, ...unit }) =>
        ofIssue(unit) ?? (n === undefined ? undefined : [`unit-${n}`, "n"]),
      ),
    }),
    (read) =>
      /** @type {Model.Chain} */ (
        modelled({
          total: 0,
          landed: 0,
          dropped: 0,
          deferred: 0,
          left: 0,
          planned: false,
          done: false,
          closed: false,
          current: NONE,
          units: NONE,
          ...read,
        })
      ),
  );

  const readRow = made(
    objectOf(
      {
        issue: readNumber,
        title: readText,
        parent: readNumber,
        status: readText,
        state: readText,
        created: readMoment,
        spans: readSpans,
        waitsOn: onceBy(
          objectOf(
            {
              issue: readNumber,
              repo: readOther,
              state: readText,
              stateReason: readText,
              build: readText,
              locality: readLocality,
              via: readText,
              why: readText,
            },
            ["issue"],
          ),
          ofIssue,
        ),
        blocks: onceBy(
          objectOf(
            { issue: readNumber, repo: readOther, state: readText, stateReason: readText, hold: readText },
            ["issue"],
          ),
          ofIssue,
        ),
        board: readText,
        folder: readText,
        branch: readText,
        system: readText,
        systemName: readText,
        systemArchived: readFlag,
        step: readText,
        detail: readText,
        tracker: objectOf({ pr: objectOf({ number: readNumber, state: readText }) }),
        qa: readReviews,
        qaMax: readCount,
        fixOf: readNumber,
        closed: readFlag,
        landed: objectOf({ pr: readNumber, version: readText, date: readMoment, into: readText }),
        reconciliation: objectOf({ state: readText, landed: readCount, total: readCount }),
        active: readFlag,
        chain: readChain,
        blockedBy: readBlockers,
        group: readText,
        order: readCount,
        run: readRun,
      },
      ["issue"],
    ),
    (read) =>
      /** @type {Model.Row} */ (
        modelled({
          spans: false,
          waitsOn: NONE,
          blocks: NONE,
          systemArchived: false,
          qa: NONE,
          closed: false,
          active: false,
          blockedBy: NONE,
          ...read,
        })
      ),
  );

  const readEntry = made(
    objectOf(
      {
        issue: readNumber,
        title: readText,
        state: readText,
        stateReason: readText,
        spans: readSpans,
        items: onceBy(
          objectOf(
            { issue: readNumber, repo: readOther, title: readText, state: readText, stateReason: readText },
            ["issue"],
          ),
          ofIssue,
        ),
      },
      ["issue"],
    ),
    (read) => /** @type {Model.Entry} */ (modelled({ spans: false, items: NONE, ...read })),
  );
  const readUnscheduled = made(
    objectOf({ issue: readNumber, title: readText, labels: listOf(readText), system: readText }, ["issue"]),
    (read) => /** @type {Model.Unscheduled} */ (modelled({ labels: NONE, ...read })),
  );
  const readLinks = made(
    objectOf({ repoBoard: readText, repoPage: readText, readme: readText }),
    ({ repoBoard, repoPage, readme }) => {
      // repoPage is the older name of repoBoard, read where the data does not give the other.
      const board = repoBoard ?? repoPage;
      return Object.freeze({
        ...(board === undefined ? {} : { repoBoard: board }),
        ...(readme === undefined ? {} : { readme }),
      });
    },
  );

  return made(
    objectOf(
      {
        repo: readRepository,
        generated: readMoment,
        asOf: readMoment,
        tree: objectOf({ ref: readText, sha: readText }),
        live: objectOf({ worktrees: readCount }),
        links: readLinks,
        systems: onceBy(
          objectOf({ slug: readText, name: readText, top: readText, slot: readCount, status: readText }, ["slug"]),
          ({ slug }) => (slug === undefined ? undefined : [slug, "slug"]),
        ),
        groups: onceBy(
          objectOf({ key: readName, issue: readNumber, title: readText }, ["key"]),
          ({ key }) => (key === undefined ? undefined : [key, "key"]),
        ),
        rows: onceBy(readRow, ofIssue),
        roadmap: onceBy(readEntry, ofIssue),
        unscheduled: onceBy(readUnscheduled, ofIssue),
      },
      ["repo"],
    ),
    (read) =>
      /** @type {Model.WorkBoard} */ (
        modelled({ systems: NONE, groups: NONE, rows: NONE, roadmap: NONE, unscheduled: NONE, ...read })
      ),
  );
}

/**
 * The model of a repository's data, or every problem of it. It is pure: the document is left as it was, and it throws
 * for no JSON value.
 * @param {unknown} document  the data, parsed
 * @returns {import("../../kinds/types.js").Outcome<Model.WorkBoard>}  a success with the model, frozen at every depth,
 *   or a failure with the problems in the order of the document: data-document alone for a value that is no object,
 *   names no schema or names another than work-board/1; else field-required, field-type, field-form and entry-once
 */
export function readWorkBoard(document) {
  return readDocument(document, [WORK_BOARD_SCHEMA], (data) => {
    const repo = Object.hasOwn(data, "repo") ? data["repo"] : undefined;
    return workBoardReader(typeof repo === "string" && present(repo) ? repo : "");
  });
}
//endregion
