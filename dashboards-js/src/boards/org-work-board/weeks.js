// The landings of an org work board by ISO week: a Row for each repository with a Cell for each week, with what is left
// out of it and its Legend, and the inspector's entry of each week a repository has a landing in. A day is a day in
// UTC. The weeks drawn are bounded, however far apart two landings stand. Every function here is pure.
import { openLink, select } from "../../elements/actions.js";
import { Cell, Chip, Group, Row, Text } from "../../elements/elements.js";
import { dateOfDay, dayOfSecond, dayWords, formatWeek, shortDayWords, weekOfDay } from "../calendar.js";
import { githubUrl, pullUrl, selectionKey } from "../links.js";
import { captionOf, chipsOf, kept, legendEntry, legendOf, lineOf, titleLine } from "../parts.js";
import { shownState } from "../runs/states.js";
import { counted } from "../words.js";
import { repositoriesOf, shownName } from "./places.js";

/** @import { BoardElement, GroupElement, InspectorEntry } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Row as Issue } from "../runs/types.js" */
/** @import { OrgWorkBoard, Repository } from "./types.js" */

/**
 * An ISO week: monday, its Monday by its number, and written, its ISO form.
 * @typedef {{ readonly year: number; readonly week: number; readonly monday: number; readonly written: string }} Week
 */
/**
 * A run that landed, with the day it landed on by its number.
 * @typedef {{ readonly row: Issue; readonly day: number }} Landing
 */
/**
 * A repository's landings: weeks, those of each week by its ISO form, by day and then number; placed, how many those
 * are; and undated, those with no day.
 * @typedef {{
 *   readonly repository: Repository;
 *   readonly weeks: ReadonlyMap<string, readonly Landing[]>;
 *   readonly placed: number;
 *   readonly undated: readonly Issue[];
 * }} WeekRow
 */
/**
 * What the weeks draw: columns, the weeks in order; rows, a repository with work-board data each; most, the most
 * landings in one week of a repository; skipped, how many weeks with no landing are left out; and without, the
 * repositories with no data.
 * @typedef {{
 *   readonly columns: readonly Week[];
 *   readonly rows: readonly WeekRow[];
 *   readonly most: number;
 *   readonly skipped: number;
 *   readonly without: readonly Repository[];
 * }} Weeks
 */

// The most weeks drawn whether anything landed in them or not, about ten years.
const MOST_WEEKS = 520;
const WEEK_DAYS = 7;

//region The model
/**
 * The week a day stands in.
 * @param {number} day
 * @returns {Week}
 */
function weekAt(day) {
  const week = weekOfDay(day);
  return Object.freeze({ ...week, written: formatWeek(week) });
}

/**
 * The landings of a repository's Rows by week.
 * @param {Repository} repository
 * @param {readonly Issue[]} rows
 * @returns {WeekRow}
 */
function weekRowOf(repository, rows) {
  /** @type {Landing[]} */
  const placed = [];
  /** @type {Issue[]} */
  const undated = [];
  for (const row of rows.filter((one) => shownState(one) === "landed")) {
    const date = row.landed?.date;
    const day = date?.seconds === undefined ? date?.day : dayOfSecond(date.seconds);
    if (day === undefined) {
      undated.push(row);
    } else {
      placed.push(Object.freeze({ row, day }));
    }
  }
  /** @type {Map<string, Landing[]>} */
  const weeks = new Map();
  for (const landing of placed.sort((a, b) => a.day - b.day || a.row.issue - b.row.issue)) {
    const { written } = weekAt(landing.day);
    const held = weeks.get(written);
    if (held === undefined) {
      weeks.set(written, [landing]);
    } else {
      held.push(landing);
    }
  }
  return Object.freeze({ repository, weeks, placed: placed.length, undated: Object.freeze(undated) });
}

/**
 * The weeks from the first landing's to the last's: every one of them where they are 520 or fewer, else those with a
 * landing alone.
 * @param {readonly WeekRow[]} rows
 * @returns {Pick<Weeks, "columns" | "skipped">}
 */
function columnsOf(rows) {
  /** @type {Map<number, Week>} */
  const landed = new Map();
  for (const { weeks } of rows) {
    for (const [landing] of weeks.values()) {
      if (landing !== undefined) {
        const week = weekAt(landing.day);
        landed.set(week.monday, week);
      }
    }
  }
  const held = [...landed.values()].sort((a, b) => a.monday - b.monday);
  const [first] = held;
  const last = held.at(-1);
  if (first === undefined || last === undefined) {
    return { columns: Object.freeze([]), skipped: 0 };
  }
  const count = (last.monday - first.monday) / WEEK_DAYS + 1;
  if (count > MOST_WEEKS) {
    return { columns: Object.freeze(held), skipped: count - held.length };
  }
  const columns = Array.from({ length: count }, (_, index) => weekAt(first.monday + WEEK_DAYS * index));
  return { columns: Object.freeze(columns), skipped: 0 };
}

/**
 * The landings of every repository of a board by week.
 * @param {OrgWorkBoard} model
 * @returns {Weeks}  frozen
 */
export function weeksModel(model) {
  const repositories = repositoriesOf(model);
  const rows = repositories.flatMap((repository) =>
    repository.board === undefined ? [] : [weekRowOf(repository, repository.board.model.rows)],
  );
  const counts = rows.flatMap(({ weeks }) => [...weeks.values()].map((landings) => landings.length));
  return Object.freeze({
    ...columnsOf(rows),
    rows: Object.freeze(rows),
    most: counts.reduce((most, count) => Math.max(most, count), 0),
    without: Object.freeze(repositories.filter(({ board }) => board === undefined)),
  });
}

/**
 * The selection key of a repository's week.
 * @param {Repository} repository
 * @param {string} written  the week's ISO form
 * @returns {string}  week:<owner>/<name>:<YYYY>-W<ww>
 */
function weekKey({ repo }, written) {
  return `week:${repo}:${written}`;
}
//endregion

//region The display
/**
 * The Cell of a repository's week: how many landed in it, which selects the week and its issues.
 * @param {string} rowKey  the Row's
 * @param {WeekRow} args  the repository's landings, which gives repository and weeks
 * @param {Week} week
 * @returns {BoardElement}
 */
function weekCell(rowKey, { repository, weeks }, { week, monday, written }) {
  const key = `${rowKey}/${written}`;
  const text = `W${week} · ${dayWords(monday)}`;
  const landings = weeks.get(written);
  if (landings === undefined) {
    return Cell({ key, text, children: [Text({ key: `${key}/none`, text: "·" })] });
  }
  const subject = weekKey(repository, written);
  const issues = landings.map(({ row }) => selectionKey(repository.repo, row.issue));
  return Cell({
    key,
    subject,
    action: select({ keys: [subject, ...issues] }),
    text,
    children: [Text({ key: `${key}/count`, text: String(landings.length) })],
  });
}

/**
 * The Row of a repository: its name, a Cell for each week, and their total.
 * @param {WeekRow} row
 * @param {readonly Week[]} columns
 * @param {string} organization
 * @returns {BoardElement}
 */
function repositoryRow(row, columns, organization) {
  const { repository, placed, undated } = row;
  const key = `weeks/repository/${repository.repo}`;
  const total = `${key}/total`;
  return Row({
    key,
    action: openLink({ href: githubUrl(repository.repo) }),
    text: shownName(repository, organization),
    children: [
      ...columns.map((week) => weekCell(key, row, week)),
      Cell({
        key: total,
        text: "Total",
        children: kept([
          Text({ key: `${total}/count`, text: String(placed) }),
          captionOf(`${total}/undated`, undated.length === 0 ? undefined : `+${undated.length} no date`),
        ]),
      }),
    ],
  });
}

/**
 * The Legend of the weeks, each entry where the display has what it explains.
 * @param {Weeks} weeks  one with a landing
 * @returns {BoardElement | undefined}
 */
function weeksLegend({ columns, rows, most }) {
  const key = "weeks/legend";
  const isDrawn = columns.length > 0;
  const isAnyEmpty = rows.some(({ weeks }) => weeks.size < columns.length);
  const isAnyUndated = rows.some(({ undated }) => undated.length > 0);
  const total = "total: the runs placed in the Row's Cells";
  /** @type {readonly (readonly [string, boolean, string])[]} */
  const entries = [
    [
      "count",
      isDrawn,
      `runs landed in the week, the count in every Cell; the most in one Cell, ${counted(most, "run")}`,
    ],
    ["none", isAnyEmpty, "· no run landed that week"],
    [
      "week",
      true,
      "a week is an ISO week, Monday to Sunday, of the date each landing records (a time by its UTC date): its " +
        "number names its Cell, with its Monday beside it",
    ],
    [
      "select",
      isDrawn,
      "select a Cell to mark its runs wherever this board draws them and to list them in the inspector",
    ],
    [
      "total",
      true,
      isAnyUndated ? `${total}; "+n no date": runs landed with no recorded date, in no week` : total,
    ],
  ];
  return legendOf(
    key,
    undefined,
    entries.map(([name, stands, words]) => (stands ? legendEntry(`${key}/${name}`, [], words) : undefined)),
  );
}

/**
 * The landings of every repository by week.
 * @param {Weeks} weeks
 * @param {string} organization  the board's
 * @param {Place} place  the place of a display of every repository
 * @returns {GroupElement}  a line of words in place of the Rows where nothing has landed
 */
export function weeksOf(weeks, organization, place) {
  const { columns, rows, skipped, without } = weeks;
  const undated = rows.flatMap(({ repository, undated: issues }) =>
    issues.map(({ issue }) => ({ number: issue, repo: repository.repo })),
  );
  const note =
    without.length === 0 || rows.length === 0
      ? undefined
      : lineOf("weeks/without", [
          Text({ key: "weeks/without/words", text: "Not counted, as they have no work-board data:" }),
          ...without.map((repository) =>
            Text({
              key: `weeks/without/repository/${repository.repo}`,
              action: openLink({ href: githubUrl(repository.repo) }),
              text: shownName(repository, organization),
            }),
          ),
        ]);
  if (columns.length === 0 && undated.length === 0) {
    const none = "No run has landed in any repository on this board yet.";
    return Group({ key: "weeks", children: kept([Text({ key: "weeks/none", text: none }), note]) });
  }
  const lede =
    "Runs landed in each repository by ISO week, Monday to Sunday; a Cell marks its runs wherever this board draws " +
    "them.";
  const waiting = `${counted(undated.length, "landing")} with no recorded date, counted and placed in no week:`;
  const left = `${counted(skipped, "week")} with no landing ${skipped === 1 ? "is" : "are"} left out`;
  return Group({
    key: "weeks",
    children: kept([
      Text({ key: "weeks/lede", text: lede }),
      ...rows.map((row) => repositoryRow(row, columns, organization)),
      undated.length === 0
        ? undefined
        : lineOf("weeks/undated", [
            Text({ key: "weeks/undated/words", text: waiting }),
            ...chipsOf("weeks/undated", undated, place),
          ]),
      note,
      captionOf("weeks/left-out", skipped === 0 ? undefined : `${left} between the first and the last`),
      weeksLegend(weeks),
    ]),
  });
}
//endregion

//region The inspector
/**
 * The days of a week in words, the Monday with its year only where it is another than the Sunday's.
 * @param {number} monday
 * @returns {string}  such as 26 Oct to 1 Nov 2026
 */
function spanWordsOf(monday) {
  const sunday = monday + WEEK_DAYS - 1;
  const isOneYear = dateOfDay(monday).year === dateOfDay(sunday).year;
  return `${isOneYear ? shortDayWords(monday) : dayWords(monday)} to ${dayWords(sunday)}`;
}

/**
 * The entries of the inspector for the weeks: one for each week a repository has a landing in, with its runs.
 * @param {Weeks} weeks
 * @param {string} organization  the board's
 * @param {Place} place  the place of a display of every repository
 * @returns {readonly InspectorEntry[]}  in the repositories' order and then the weeks'
 */
export function weekEntries({ rows }, organization, place) {
  return rows.flatMap(({ repository, weeks }) =>
    [...weeks].flatMap(([written, landings]) => {
      const [first] = landings;
      if (first === undefined) {
        return [];
      }
      const { repo } = repository;
      const { year, week, monday } = weekAt(first.day);
      const key = `about/${repo}/${written}`;
      const lines = landings.map(({ row, day }) => {
        const line = `${key}/${selectionKey(repo, row.issue)}`;
        const { pr, version } = row.landed ?? {};
        return titleLine(line, { number: row.issue, repo, title: row.title }, place, {
          after: [
            captionOf(`${line}/landed`, `landed ${dayWords(day)}`),
            pr === undefined
              ? undefined
              : Chip({ key: `${line}/pull`, action: openLink({ href: pullUrl(repo, pr) }), text: `PR #${pr}` }),
            captionOf(`${line}/version`, version),
          ],
        });
      });
      return [
        {
          subject: weekKey(repository, written),
          text: `${shownName(repository, organization)} · week ${week} of ${year}`,
          children: kept([
            Text({
              key: `${key}/span`,
              text: `${spanWordsOf(monday)} · ${counted(landings.length, "run")} landed`,
            }),
            ...lines,
            captionOf(`${key}/marked`, "Marked wherever this board draws them."),
          ]),
        },
      ];
    }),
  );
}
//endregion
