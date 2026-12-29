// The data of one repository's runs, of the schema work-board/1, read and checked into the model of types.js, or every
// problem of it: a whole document, or one that stands within another. What the boards of runs do not read is left
// unread, whatever it holds; null, an empty string and white space alone read as left out, save a dependency's
// locality, whose null says that none fits. A repository that is the data's own is left out of the model, so that an
// issue has one identity. A run's record and a Row's reviews are read by ../run-record.js, which every board that holds
// a run uses. The module is pure: it changes nothing of its argument and throws for no JSON value.
import {
  blocksReader,
  byIssue,
  countFrom,
  listOf,
  made,
  modelled,
  objectOf,
  onceBy,
  otherThan,
  present,
  readDocument,
  readFlag,
  readMoment,
  readName,
  readRepository,
  readText,
  waitsOnReader,
  withOneOf,
} from "../reading.js";
import { readReviews, readRun } from "../run-record.js";

/** @import { Reader } from "../reading.js" */
/** @import * as Model from "./types.js" */

/** The schema name a repository's data carries. */
export const WORK_BOARD_SCHEMA = "work-board/1";
/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);
const readNumber = countFrom(1);

//region The document
/**
 * The reader of a repository's data.
 * @param {string} own  the repository whose data it is, "" where it could not be read; the model leaves it out wherever
 *   the data names it
 * @returns {Reader<Model.WorkBoard>}
 */
export function workBoardReader(own) {
  const readOther = otherThan(own);
  // Any text says that the issue spans others; what it says is not kept.
  const readSpans = made(readText, () => true);
  const ofIssue = byIssue(own);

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
        waitsOn: waitsOnReader(own),
        blocks: blocksReader(own),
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
