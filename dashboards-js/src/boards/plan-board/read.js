// The data of an issue's board, of the schema plan-board/1, read and checked into the model of types.js, or every
// problem of it: the board with its Rows and its units, and of its own the roadmap, the follow-ups, the notes and the
// links; the consequences, the test classes and the lines by folder are read by their own modules. What the board does
// not show is left unread, whatever it holds; null, an empty string and white space alone read as left out. A
// repository that is the data's own is left out of the model, so that an issue has one identity. The module is pure:
// it changes nothing of its argument and throws for no JSON value.
import { matches } from "../../elements/patterns.js";
import { issueIdentity } from "../links.js";
import {
  checkOnce,
  countFrom,
  isObject,
  listOf,
  made,
  modelled,
  namedOf,
  numberedOf,
  objectOf,
  onceBy,
  onceOf,
  otherThan,
  pairsOf,
  present,
  readDocument,
  readFlag,
  readMoment,
  readName,
  readRepository,
  readText,
  wrongForm,
  wrongType,
} from "../reading.js";
import { readRun as readRecord } from "../run-record.js";
import { readTests } from "./read-classes.js";
import { readFootprint } from "./read-footprint.js";
import { readImpact } from "./read-impact.js";
import { namedReader, readMilestones, readPhasedTrail, runReader } from "./read-run.js";

/** @import { Outcome } from "../../kinds/types.js" */
/** @import { Gathered, Path, Reader } from "../reading.js" */
/** @import * as Model from "./types.js" */

/** The schema name the data of an issue's board carries. */
export const PLAN_BOARD_SCHEMA = "plan-board/1";
/** The folder the boards of a repository's issues stand in. */
const PLANS = "docs/plans";
/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);
const readNumber = countFrom(1);
const readTexts = listOf(readText);
/** The issues that landed together with one, each once. */
const readTogether = onceOf(readNumber);

//region The gap and the options
/** @type {Reader<Model.Gap>} */
const readGap = made(
  objectOf({
    kind: readText,
    summary: readText,
    detail: readText,
    evidence: readTexts,
    source: readText,
    link: readText,
  }),
  (gap) => Object.freeze({ ...gap, evidence: gap.evidence ?? NONE }),
);

/** @type {Reader<Model.Option>} */
const readOption = made(
  objectOf(
    {
      id: readName,
      name: readText,
      signature: readText,
      summary: readText,
      verdict: readText,
      chosen: readFlag,
      why: readText,
      wins: readText,
      source: readText,
      link: readText,
    },
    ["id"],
  ),
  (option) => modelled({ ...option, chosen: option.chosen ?? false }),
);
//endregion

//region The verdict and what was built
/** @type {Reader<Model.Statement>} */
const readStatement = made(
  objectOf({
    text: readText,
    state: readText,
    ref: readText,
    label: readText,
    refNumber: objectOf({ ref: readText, label: readText, from: readText }),
    excerpt: objectOf({ ref: readText, heading: readText, paragraph: readText }),
  }),
  ({ text, ...statement }) => (text === undefined ? undefined : Object.freeze({ ...statement, text })),
);
const readStatements = listOf(readStatement);

/** @type {Reader<Model.Verdict>} */
const readVerdict = made(
  objectOf({
    kind: readText,
    list: readText,
    statements: readStatements,
    summary: readText,
    defense: readText,
    steps: listOf(
      made(objectOf({ id: readText, what: readText, files: readTexts, check: readText, link: readText }), (step) =>
        Object.freeze({ ...step, files: step.files ?? NONE }),
      ),
    ),
    tests: readTexts,
    risks: readTexts,
    leaves: readTexts,
    source: readText,
    link: readText,
  }),
  ({ list, ...verdict }) =>
    Object.freeze({
      ...verdict,
      numbered: list === "numbered",
      statements: verdict.statements ?? NONE,
      steps: verdict.steps ?? NONE,
      tests: verdict.tests ?? NONE,
      risks: verdict.risks ?? NONE,
      leaves: verdict.leaves ?? NONE,
    }),
);

/** @type {Reader<{ readonly option?: string; readonly verdict?: string }>} */
const readSettled = objectOf({ option: readText, verdict: readText });

/**
 * Reads which option a change settles: its id, or its id with how it was settled.
 * @type {Reader<{ readonly option?: string; readonly verdict?: string }>}
 */
function readSettles(value, path, found) {
  if (!present(value)) {
    return undefined;
  }
  if (typeof value === "string") {
    return Object.freeze({ option: value });
  }
  return isObject(value)
    ? readSettled(value, path, found)
    : wrongForm('an option\'s id or { "option": <its id>, "verdict": <how it was settled> }', value, path, found);
}

/**
 * The reader of what was built.
 * @param {string} own  the board's own repository
 * @returns {Reader<Model.Built>}
 */
function readBuilt(own) {
  const fields = {
    state: readText,
    statements: readStatements,
    summary: readText,
    changes: listOf(
      objectOf({
        what: readText,
        why: readText,
        when: readText,
        ref: readText,
        link: readText,
        settles: readSettles,
      }),
    ),
    files: readTexts,
    tests: readText,
    commits: readTexts,
    verified: readText,
    issue: namedReader(own, false),
    into: readText,
    pr: readNumber,
    merge: readText,
    link: readText,
  };
  return made(objectOf(fields), (built) =>
    Object.freeze({
      ...built,
      statements: built.statements ?? NONE,
      changes: built.changes ?? NONE,
      files: built.files ?? NONE,
      commits: built.commits ?? NONE,
    }),
  );
}
//endregion

//region Units
/**
 * Reads two counts, one from before a change and one from after it.
 * @type {Reader<readonly [number, number]>}
 */
const readBeforeAfter = made(listOf(readCount), (counts) => {
  const [before, after] = counts;
  return before === undefined || after === undefined ? undefined : Object.freeze([before, after]);
});

/** @type {Reader<{ readonly classes: number; readonly members: number }>} */
const readShape = made(objectOf({ classes: readCount, members: readCount }), ({ classes, members }) =>
  classes === undefined || members === undefined ? undefined : Object.freeze({ classes, members }),
);

/**
 * Reads the change of a unit's API dump, which stands only with every one of its figures.
 * @type {Reader<Model.Dump>}
 */
const readDump = made(
  objectOf({
    merge: readText,
    dumps: readCount,
    changed: readFlag,
    lines: readBeforeAfter,
    classes: readBeforeAfter,
    members: readBeforeAfter,
    added: readShape,
    removed: readShape,
  }),
  ({ merge, dumps, changed = false, lines, classes, members, added, removed }) => {
    if (
      dumps === undefined ||
      lines === undefined ||
      classes === undefined ||
      members === undefined ||
      added === undefined ||
      removed === undefined
    ) {
      return undefined;
    }
    const figures = { dumps, changed, lines, classes, members, added, removed };
    return Object.freeze({ ...(merge === undefined ? {} : { merge }), ...figures });
  },
);

/** @type {Reader<Model.Reading>} */
const readReading = made(
  objectOf({
    unread: readFlag,
    status: readText,
    step: readText,
    board: readText,
    asOf: readMoment,
    chain: made(
      objectOf({ landed: readCount, total: readCount, started: readFlag }),
      ({ landed, total, started = false }) =>
        landed === undefined || total === undefined ? undefined : Object.freeze({ landed, total, started }),
    ),
    created: readMoment,
    landed: made(objectOf({ date: readMoment }), ({ date }) => date),
  }),
  (reading) => Object.freeze({ ...reading, unread: reading.unread ?? false }),
);

/**
 * Reads the runs of a unit's own units: each the issue of the board's repository that ran, and the record of its run.
 * An entry with no issue or no run is left out.
 * @type {Reader<NonNullable<Model.BoardUnit["runs"]>>}
 */
const readRuns = listOf(
  made(objectOf({ issue: readNumber, run: readRecord }), ({ issue, run }) =>
    issue === undefined || run === undefined ? undefined : Object.freeze({ issue, run }),
  ),
);

/**
 * The days a unit was filed and landed: its own block of days wherever that stands, one with no day in it too, and
 * that alone; else those read of its board.
 * @param {NonNullable<Model.BoardUnit["dates"]> | undefined} dates  the unit's own
 * @param {Model.Reading | undefined} reading  what is read of its board
 * @returns {Model.BoardUnit["dates"]}  undefined where it has no block of its own and none was read of its board
 */
function daysOf(dates, reading) {
  if (dates !== undefined) {
    return dates;
  }
  const { created, landed } = reading ?? {};
  if (created === undefined && landed === undefined) {
    return undefined;
  }
  return Object.freeze({ ...(created === undefined ? {} : { created }), ...(landed === undefined ? {} : { landed }) });
}

/**
 * The reader of a unit: what names it is its issue, or, where it has none yet, its number and its slug.
 * @param {string} own  the board's own repository
 * @returns {Reader<Model.BoardUnit>}
 */
function readUnit(own) {
  const readNamed = namedReader(own, false);
  const readUnits = listOf(namedReader(own, true));
  const fields = {
    n: readCount,
    slug: readText,
    issue: readNamed,
    blockedBy: readUnits,
    versions: readText,
    branch: readText,
    folder: readText,
    board: readText,
    live: runReader(own),
    landing: made(objectOf({ pr: readNumber, merge: readText, into: readText, landedWith: readTogether }), (landing) =>
      Object.freeze({ ...landing, landedWith: landing.landedWith ?? NONE }),
    ),
    prior: readText,
    reading: readReading,
    needs: listOf(
      made(objectOf({ from: readNamed, artifact: readText, version: readText, out: readFlag }), (need) =>
        Object.freeze({ ...need, out: need.out ?? false }),
      ),
    ),
    after: readUnits,
    dump: readDump,
    run: readRecord,
    runs: readRuns,
    tests: readTests,
    dates: objectOf({ created: readMoment, landed: readMoment }),
  };
  return made(objectOf(fields), ({ issue, dates, ...unit }) => {
    const { n, slug } = unit;
    const byNumber = Object.freeze({
      ...(n === undefined ? {} : { unit: n }),
      ...(slug === undefined ? {} : { slug }),
    });
    const days = daysOf(dates, unit.reading);
    return Object.freeze({
      ...unit,
      named: issue ?? byNumber,
      blockedBy: unit.blockedBy ?? NONE,
      needs: unit.needs ?? NONE,
      after: unit.after ?? NONE,
      ...(days === undefined ? {} : { dates: days }),
    });
  });
}
//endregion

//region Rows
/**
 * The reader of a Row.
 * @param {string} own  the board's own repository
 * @returns {Reader<Model.Row>}
 */
function readRow(own) {
  const fields = {
    id: readName,
    group: readText,
    name: readText,
    system: readText,
    where: readText,
    gap: readGap,
    options: onceBy(readOption, ({ id }) => (id === undefined ? undefined : [id, "id"])),
    verdict: readVerdict,
    asBuilt: readBuilt(own),
    unit: readUnit(own),
  };
  return made(objectOf(fields, ["id"]), (row) => modelled({ ...row, options: row.options ?? NONE }));
}

/**
 * The reader of a board's Rows: each once by its id, and each unit once by its issue and by its number, so that a unit
 * has one Row wherever another names it.
 * @param {string} own  the board's own repository
 * @returns {Reader<readonly Model.Row[]>}
 */
function readRows(own) {
  // Each Row is read with its path, since one that reads as undefined is left out and moves those after it.
  const readEntries = listOf(made(readRow(own), (row, path) => ({ row, path })));
  return made(readEntries, (entries, _, found) => {
    const where = "on the board";
    /**
     * @param {(row: Model.Row) => string | undefined} identity
     * @param {readonly string[]} place  where the identity stands below its Row
     */
    const holdOnce = (identity, place) =>
      checkOnce(
        entries,
        ({ row }) => identity(row),
        ({ path }) => [...path, ...place],
        found,
        where,
      );
    holdOnce(({ id }) => id, ["id"]);
    holdOnce(
      ({ unit }) => {
        const { issue, repo } = unit?.named ?? {};
        return issue === undefined ? undefined : issueIdentity(issue, repo, own);
      },
      ["unit", "issue"],
    );
    holdOnce(({ unit }) => (unit?.n === undefined ? undefined : String(unit.n)), ["unit", "n"]);
    return Object.freeze(entries.map(({ row }) => row));
  });
}
//endregion

//region The board
/** @type {Reader<Model.PlanSystem>} */
const readSystem = made(
  objectOf(
    {
      slug: readName,
      name: readText,
      top: readText,
      slot: readCount,
      status: readText,
      board: readText,
      page: readText,
    },
    ["slug"],
  ),
  (system) => modelled(system),
);

/** @type {Reader<NonNullable<Model.PlanBoard["links"]>>} */
const readLinks = made(
  objectOf({
    boards: namedOf(readText),
    pages: namedOf(readText),
    repoBoard: readText,
    repoPage: readText,
    workBoard: readText,
  }),
  (links) => Object.freeze({ ...links, boards: links.boards ?? NONE, pages: links.pages ?? NONE }),
);

/**
 * The reader of the roadmap a board's issue is part of. One with no issue of its own reads as none, and an item with
 * no issue is left out.
 * @param {string} own  the board's own repository
 * @returns {Reader<Model.Roadmap>}
 */
function readRoadmap(own) {
  const readItem = made(
    objectOf({
      issue: readNumber,
      repo: otherThan(own),
      title: readText,
      state: readText,
      stateReason: readText,
      ref: readText,
      section: readText,
    }),
    ({ issue, ...item }) => (issue === undefined ? undefined : Object.freeze({ ...item, issue })),
  );
  return made(
    objectOf({ issue: readNumber, title: readText, asOf: readMoment, items: listOf(readItem) }),
    ({ issue, ...roadmap }) =>
      issue === undefined ? undefined : Object.freeze({ ...roadmap, issue, items: roadmap.items ?? NONE }),
  );
}

/**
 * The reader of the follow-ups and related issues. One with neither an issue, a name nor a note is left out.
 * @param {string} own  the board's own repository
 * @returns {Reader<readonly Model.FollowUp[]>}
 */
function readFollowUps(own) {
  const fields = { issue: readNumber, repo: otherThan(own), title: readText, note: readText, name: readText };
  return listOf(
    made(objectOf(fields), (followUp) =>
      followUp.issue === undefined && followUp.name === undefined && followUp.note === undefined ? undefined : followUp,
    ),
  );
}

const readDatedNote = made(objectOf({ what: readText, when: readMoment }), ({ what, when }) =>
  what === undefined ? undefined : Object.freeze({ what, ...(when === undefined ? {} : { when }) }),
);
const readPlainNote = made(readText, (what) => Object.freeze({ what }));

/**
 * Reads an entry of a note: a text, or what it says with when it was written. One that says nothing is left out; a
 * value that is neither a string nor an object is a field-type.
 * @type {Reader<Model.NoteEntry>}
 */
function readNoteEntry(value, path, found) {
  if (!present(value)) {
    return undefined;
  }
  if (typeof value === "string") {
    return readPlainNote(value, path, found);
  }
  return isObject(value) ? readDatedNote(value, path, found) : wrongType("a string or an object", value, path, found);
}

const readNoteEntries = made(listOf(readNoteEntry), (entries) => (entries.length === 0 ? undefined : entries));
const readOneNote = made(readPlainNote, (entry) => Object.freeze([entry]));

/**
 * Reads the entries of one note: a text, which is one entry, or a list of entries. A note with no entry is left out;
 * a value that is neither a string nor a list is a field-type.
 * @type {Reader<readonly Model.NoteEntry[]>}
 */
function readNote(value, path, found) {
  if (!present(value)) {
    return undefined;
  }
  if (typeof value === "string") {
    return readOneNote(value, path, found);
  }
  return Array.isArray(value)
    ? readNoteEntries(value, path, found)
    : wrongType("a string or a list", value, path, found);
}

/** Reads the notes, each under its name, which is free text. */
const readNotes = pairsOf(readNote);

/**
 * The reader of the issue that a board's issue is part of, or is a fix to.
 * @param {string} own  the board's own repository
 * @returns {Reader<Model.Related>}
 */
function readRelated(own) {
  const fields = { issue: namedReader(own, false), title: readText, board: readText };
  return made(objectOf(fields, ["issue"]), ({ issue, ...related }) => modelled({ ...issue, ...related }));
}

/** @type {Reader<Model.Landed>} */
const readLanded = made(
  objectOf({
    ref: readText,
    sha: readText,
    date: readMoment,
    at: readMoment,
    pr: readNumber,
    merge: readText,
    version: readText,
    into: readText,
    landedWith: readTogether,
    commits: listOf(objectOf({ sha: readText, at: readMoment, step: readText })),
    approx: listOf(
      objectOf({ step: readText, visit: readNumber, since: readMoment, ended: readMoment, source: readText }),
    ),
    footprint: readFootprint,
  }),
  (landed) =>
    Object.freeze({
      ...landed,
      landedWith: landed.landedWith ?? NONE,
      commits: landed.commits ?? NONE,
      approx: landed.approx ?? NONE,
    }),
);

/**
 * Checks that a folder makes a path of the contract's form.
 * @param {string} folder
 * @param {string} written  the value of the data the folder is made from
 * @param {Path} path
 * @param {Gathered[]} found
 * @returns {string | undefined}
 */
function folderPath(folder, written, path, found) {
  const form = "a path of the repository, with no '.', no '..' and no empty segment and no backslash";
  return matches("path", folder) ? folder : wrongForm(form, written, path, found);
}

/**
 * Reads the path of the board's folder, one '/' at its end cut.
 * @type {Reader<string>}
 */
const readFolder = made(readText, (text, path, found) =>
  folderPath(text.endsWith("/") ? text.slice(0, -1) : text, text, path, found),
);

/**
 * The reader of a whole document.
 * @param {string} own  the board's own repository
 * @returns {Reader<Model.PlanBoard>}
 */
function boardReader(own) {
  const readRun = runReader(own);
  const fields = {
    repo: readRepository,
    issue: readNumber,
    folder: readFolder,
    slug: readText,
    kind: readText,
    spans: readText,
    title: readText,
    issueTitle: readText,
    function: readText,
    status: readText,
    branch: readText,
    sized: readMoment,
    parent: readRelated(own),
    fixOf: readRelated(own),
    baseline: objectOf({ ref: readText, sha: readText, date: readMoment }),
    asBuilt: readLanded,
    closed: objectOf({ at: readMoment }),
    systems: onceBy(readSystem, ({ slug }) => (slug === undefined ? undefined : [slug, "slug"])),
    links: readLinks,
    issueBoards: numberedOf(readText),
    milestones: readMilestones,
    trail: readPhasedTrail,
    documents: listOf(objectOf({ label: readText, path: readText, note: readText })),
    impact: readImpact,
    tests: readTests,
    roadmap: readRoadmap(own),
    followUps: readFollowUps(own),
    notes: readNotes,
    foundation: made(objectOf({ considered: readFlag }), ({ considered = false }) => Object.freeze({ considered })),
    rows: readRows(own),
    wip: readRun,
  };
  return made(objectOf(fields, ["repo", "issue"]), ({ slug, kind, spans, wip, ...board }, path, found) => {
    const named = slug === undefined ? PLANS : `${PLANS}/${slug}`;
    const folder = board.folder ?? folderPath(named, slug ?? "", [...path, "slug"], found);
    // An object with no field is no fault, so it always reads as a run.
    const run = wip ?? readRun({}, [], []);
    return modelled({
      ...board,
      folder,
      tracking: kind === "tracking",
      spans: spans !== undefined,
      systems: board.systems ?? NONE,
      issueBoards: board.issueBoards ?? NONE,
      milestones: board.milestones ?? NONE,
      trail: board.trail ?? NONE,
      documents: board.documents ?? NONE,
      rows: board.rows ?? NONE,
      followUps: board.followUps ?? NONE,
      notes: board.notes ?? NONE,
      run,
    });
  });
}

/**
 * Reads the data document of an issue's board.
 * @param {unknown} document  the data, parsed
 * @returns {Outcome<Model.PlanBoard>}  a success with the model, or a failure with every problem in the order of the
 *   document
 */
export function readPlanBoard(document) {
  return readDocument(document, [PLAN_BOARD_SCHEMA], ({ repo }) => boardReader(typeof repo === "string" ? repo : ""));
}
//endregion
