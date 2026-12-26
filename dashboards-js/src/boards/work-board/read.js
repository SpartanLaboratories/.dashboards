// A repository work board's data, board.json of the schema work-board/1, read and checked into the model of types.js,
// or every problem of it. What the board does not read is left unread, whatever it holds; null, an empty string and
// white space alone read as left out, save a dependency's locality, whose null says that none fits. A repository that
// is the board's own is left out of the model, so that an issue has one identity. The module is pure: it changes
// nothing of its argument and throws for no JSON value.
import { failure, success } from "../../kinds/outcome.js";
import { ruleProblem } from "../../elements/problem.js";
import { describeReceived } from "../../elements/refusal.js";
import { dayOfMoment, formatStamp, parseStamp } from "../calendar.js";
import { issueIdentity } from "../links.js";
import { FINDING_KINDS, FINDING_SEVERITIES } from "../names.js";
import {
  checkOnce,
  countFrom,
  countsOf,
  holds,
  isObject,
  listOf,
  objectOf,
  present,
  problemsOf,
  readFlag,
  readText,
  wrongForm,
} from "../reading.js";
import { AS_BUILT } from "./states.js";

/** @import { Gathered, Path, Reader } from "../reading.js" */
/** @import * as Model from "./types.js" */

const SCHEMA = "work-board/1";
/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);
const readNumber = countFrom(1);

//region Strings of a form
// A character no name in an element's key holds: white space, '/' or '#'.
//language=RegExp
const NO_NAME_CHARACTER = /[\s/#]/u;

/**
 * Whether a string may stand in an element's key as a name.
 * @param {string} text
 * @returns {boolean}
 */
function isName(text) {
  return text !== "" && !NO_NAME_CHARACTER.test(text);
}

/**
 * Reads a repository: <owner>/<name>, neither part empty nor holding white space, '/' or '#'.
 * @type {Reader<string>}
 */
function readRepository(value, path, found) {
  const text = readText(value, path, found);
  if (text === undefined) {
    return undefined;
  }
  const parts = text.split("/");
  return parts.length === 2 && parts.every(isName) ? text : wrongForm("<owner>/<name>", value, path, found);
}

/**
 * Reads a name that enters an element's key: it holds no white space, '/' or '#'.
 * @type {Reader<string>}
 */
function readName(value, path, found) {
  const text = readText(value, path, found);
  if (text === undefined) {
    return undefined;
  }
  return isName(text) ? text : wrongForm("a name without white space, '/' or '#'", value, path, found);
}

/**
 * Reads a stamp as whole seconds from 1970.
 * @type {Reader<number>}
 */
function readStamp(value, path, found) {
  const text = readText(value, path, found);
  if (text === undefined) {
    return undefined;
  }
  return parseStamp(text) ?? wrongForm("a stamp that names an instant, with its zone", value, path, found);
}

/**
 * Reads a moment: any string, with what it says where it is a stamp or begins with a day.
 * @type {Reader<Model.Moment>}
 */
function readMoment(value, path, found) {
  const written = readText(value, path, found);
  if (written === undefined) {
    return undefined;
  }
  const seconds = parseStamp(written);
  const day = dayOfMoment(written);
  return Object.freeze({
    written,
    ...(seconds === undefined ? {} : { stamp: formatStamp(seconds), seconds }),
    ...(day === undefined ? {} : { day }),
  });
}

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

//region Readers built from others
/**
 * A reader with what it reads made into another value.
 * @template T, U
 * @param {Reader<T>} reader
 * @param {(read: T, path: Path, found: Gathered[]) => U} make
 * @returns {Reader<U>}
 */
function made(reader, make) {
  return (value, path, found) => {
    const read = reader(value, path, found);
    return read === undefined ? undefined : make(read, path, found);
  };
}

/**
 * A reader of an object that must hold one of some fields, the ones an identity is read from.
 * @template T
 * @param {Reader<T>} reader
 * @param {readonly string[]} names
 * @returns {Reader<T>}
 */
function withOneOf(reader, names) {
  return (value, path, found) => {
    if (isObject(value) && !names.some((name) => holds(value, name))) {
      const words = names.map((name) => JSON.stringify(name)).join(" or ");
      found.push({ rule: "field-required", path, message: `must hold the field ${words}` });
    }
    return reader(value, path, found);
  };
}

/**
 * The reader of a list whose entries each stand once, by their identity.
 * @template T
 * @param {Reader<T>} entry
 * @param {(entry: T) => readonly [string, string] | undefined} identity  an entry's identity and the name of the field
 *   it is read from; undefined for an entry whose identity could not be read
 * @returns {Reader<readonly T[]>}
 */
function onceBy(entry, identity) {
  // Each entry is read with its path, since one that reads as undefined is left out and moves those after it.
  const readEntries = listOf(made(entry, (read, path) => ({ read, path })));
  return made(readEntries, (entries, _, found) => {
    checkOnce(
      entries,
      ({ read }) => identity(read)?.[0],
      ({ read, path }) => [...path, identity(read)?.[1] ?? ""],
      found,
    );
    return Object.freeze(entries.map(({ read }) => read));
  });
}

/**
 * A read object as the model has it. A field the model requires and the object lacks was gathered as a problem, and a
 * model with a problem is never handed out, so the object is typed as the model's.
 * @template T
 * @param {object} fields
 * @returns {T}
 */
function modelled(fields) {
  return /** @type {T} */ (/** @type {unknown} */ (Object.freeze(fields)));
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
 * The reader of a board's data.
 * @param {string} own  the board's own repository, "" where it could not be read
 * @returns {Reader<Model.WorkBoard>}
 */
function boardReader(own) {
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
 * The model of a repository work board's data, or every problem of it. It is pure: the document is left as it was, and
 * it throws for no JSON value.
 * @param {unknown} document  the data, parsed
 * @returns {import("../../kinds/types.js").Outcome<Model.WorkBoard>}  a success with the model, frozen at every depth,
 *   or a failure with the problems in the order of the document: data-document alone for a value that is no object,
 *   names no schema or names another than work-board/1; else field-required, field-type, field-form and entry-once
 */
export function readWorkBoard(document) {
  if (!isObject(document) || !holds(document, "schema")) {
    const message = `must be an object that names its schema, ${SCHEMA}. Received ${describeReceived(document)}`;
    return failure([ruleProblem("data-document", "", message)]);
  }
  if (document["schema"] !== SCHEMA) {
    const message = `must be ${JSON.stringify(SCHEMA)}. Received ${describeReceived(document["schema"])}`;
    return failure([ruleProblem("data-document", "/schema", message)]);
  }
  const repo = Object.hasOwn(document, "repo") ? document["repo"] : undefined;
  /** @type {Gathered[]} */
  const found = [];
  const read = boardReader(typeof repo === "string" && present(repo) ? repo : "")(document, [], found);
  return read === undefined || found.length > 0 ? failure(problemsOf(document, found)) : success(read);
}
//endregion
