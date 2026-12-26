// The inspector of a repository work board: one entry for each issue and each day the board lets a reader select, with
// everything the board says of it, whichever display it was chosen in. Every function here is pure.
import { Cell, Group, Label, Row, ShareBar, SlotBar, Text, Timeline } from "../../elements/elements.js";
import { dayOfSecond, dayWords, formatDay, formatStamp, shortDayWords } from "../calendar.js";
import { issueIdentity, issueLabel, selectionKey } from "../links.js";
import { passName, workLabel, workTone } from "../names.js";
import { captionOf, issueChip, kept, lineOf, momentText, titleLine, titleWords } from "../parts.js";
import { counted, joined, percentOf, spanWords } from "../words.js";
import { landedAt } from "./clock.js";
import { dayKey, flowModel } from "./flow.js";
import { depthFirst, roadmapParents } from "./forest.js";
import { parentsOf } from "./record.js";
import { asIssue, bareStateElement, pillOf, systemLabel, systemOf } from "./row.js";
import {
  activeSeconds,
  activeWords,
  asBuiltShares,
  slotsOf,
  timeByKind,
  visitIdentity,
  visitParts,
  visitWords,
  visitsOf,
} from "./run.js";
import {
  ROW_STATES,
  VERDICTS,
  asBuiltParts,
  landedInto,
  reviewWords,
  rowStatus,
  shownState,
  systemTone,
  verdictOf,
} from "./states.js";
import { rankedWaits, reach, stateWord, waitingWords } from "./waits.js";

/** @import { BoardElement, InspectorEntry } from "../../elements/types.js" */
/** @import { Issue, Place } from "../parts.js" */
/** @import { FlowDay } from "./flow.js" */
/** @import { Forest, Node } from "./forest.js" */
/** @import * as Model from "./types.js" */
/** @import { WaitsGraph } from "./waits.js" */

/**
 * An issue an entry is of: what a line names it by, its key, and where the board has each, its Row, its place in the
 * tree, what else names it says of its state, and its system's slug.
 * @typedef {Issue & {
 *   readonly subject: string;
 *   readonly identity: string;
 *   readonly row?: Model.Row | undefined;
 *   readonly node?: Node | undefined;
 *   readonly said?: { readonly state?: string; readonly stateReason?: string };
 *   readonly system?: string | undefined;
 * }} Subject
 */

//region A run
/**
 * The line of a run's landing.
 * @param {string} key
 * @param {Model.Row} row
 * @returns {BoardElement | undefined}  undefined for an issue that has not landed
 */
function landedLine(key, row) {
  const at = row.landed?.date ?? row.run?.merged;
  if (at === undefined && rowStatus(row) !== "landed") {
    return undefined;
  }
  const rows = row.run?.rows;
  return lineOf(key, [
    Text({ key: `${key}/words`, text: at === undefined ? "its landing day not recorded" : "landed" }),
    at && momentText(`${key}/at`, at),
    rows === undefined ? undefined : Text({ key: `${key}/rows`, text: counted(rows, "Row") }),
  ]);
}

/**
 * The times of a run: its active time, its Timeline, the time of each kind of work, and each visit.
 * @param {string} key  the entry's
 * @param {Model.Row} row
 * @param {Model.Run} run
 * @returns {readonly (BoardElement | undefined)[]}
 */
function timesOf(key, row, run) {
  const visits = visitsOf(run);
  if (visits.length === 0) {
    return [Text({ key: `${key}/no-times`, text: "no step times recorded" })];
  }
  const { untimed } = run;
  const without = untimed > 0 ? ` (${counted(untimed, "visit")} without times, not counted)` : "";
  const total = activeSeconds(run);
  const kinds = timeByKind(run).map(([kind, seconds]) => {
    const share = total === 0 ? "" : ` (${percentOf(seconds, total)} %)`;
    return `${workLabel(kind)} ${spanWords(seconds)}${share}`;
  });
  return [
    Text({
      key: `${key}/active`,
      text: `${activeWords(run, rowStatus(row))} over ${counted(visits.length, "timed visit")}${without}.`,
    }),
    Timeline({ key: `${key}/timeline`, parts: visitParts(visits, `${key}/timeline`) }),
    Text({ key: `${key}/kinds`, text: kinds.join(", ") }),
    ...visits.map((visit) => {
      const line = `${key}/visits/${visitIdentity(visit)}`;
      const { from, to, family, shade } = visit;
      /**
       * @param {string} name
       * @param {string} column
       * @param {{ readonly time: string } | { readonly text: string }} said
       */
      const cell = (name, column, said) =>
        Cell({ key: `${line}/${name}`, text: column, children: [Text({ key: `${line}/${name}/at`, ...said })] });
      return Row({
        key: line,
        tone: workTone(family, shade),
        text: visitWords(visit),
        children: [
          cell("from", "From", { time: formatStamp(from) }),
          cell("to", "To", { time: formatStamp(to) }),
          cell("time", "Time", { text: spanWords(to - from) }),
        ],
      });
    }),
  ];
}

/**
 * A run's Rows as built.
 * @param {string} key  the entry's
 * @param {Model.Run} run
 * @returns {readonly BoardElement[]}  empty for a run with none recorded
 */
function asBuiltOf(key, run) {
  const bar = `${key}/as-built`;
  const parts = asBuiltShares(run, `${bar}/bar`);
  const words = asBuiltParts(run.asBuilt).map(({ count, word }) => `${count} ${word}`);
  return parts.length === 0
    ? []
    : [ShareBar({ key: bar, parts }), Text({ key: `${bar}/counts`, text: joined(words) })];
}

/**
 * A run's Quality Reviews, with their verdicts and their findings.
 * @param {string} key  the entry's
 * @param {Model.Row} row
 * @param {Model.Run} args  the run, which gives qa
 * @returns {readonly BoardElement[]}  empty for a run with none
 */
function reviewsOf(key, row, { qa }) {
  const bar = `${key}/reviews`;
  return qa.length === 0
    ? []
    : [
        SlotBar({ key: bar, max: qa.length, slots: slotsOf(qa, row, `${bar}/bar`) }),
        ...qa.map((review) => {
          const { word } = VERDICTS[verdictOf(row, review)];
          const words = joined([`${passName(review.pass)}: ${word}`, reviewWords(review)]);
          return Text({ key: `${bar}/${review.pass}`, text: words });
        }),
      ];
}

/**
 * What the board records of an issue's run.
 * @param {string} key  the entry's
 * @param {Model.Row} row
 * @returns {readonly (BoardElement | undefined)[]}
 */
function runOf(key, row) {
  const { run, chain } = row;
  if (run !== undefined) {
    return [
      landedLine(`${key}/landed`, row),
      ...timesOf(key, row, run),
      ...asBuiltOf(key, run),
      ...reviewsOf(key, row, run),
    ];
  }
  const at = chain === undefined ? landedAt(row) : undefined;
  const words = "No step times recorded on its board; it landed";
  return [
    landedLine(`${key}/landed`, row),
    at === undefined
      ? undefined
      : Text({ key: `${key}/no-times`, text: `${words} ${shortDayWords(dayOfSecond(at))}.` }),
  ];
}
//endregion

//region An issue
/**
 * An issue's state, its system and the issue it is part of.
 * @param {string} key
 * @param {Subject} args  the issue, which gives row, node, said and system
 * @param {number | undefined} parent
 * @param {Model.WorkBoard} model
 * @param {Place} place
 * @returns {BoardElement | undefined}
 */
function stateLine(key, { row, node, said, system: slug }, parent, model, place) {
  const system = systemOf(model, slug);
  /** @type {(BoardElement | undefined)[]} */
  let state;
  if (row !== undefined) {
    const look = ROW_STATES[shownState(row)];
    state = [
      pillOf(`${key}/pill`, look, landedInto(row, model.rows) ?? look.word),
      systemLabel(`${key}/system`, row, model),
    ];
  } else if (node !== undefined) {
    state = [bareStateElement(key, node)];
  } else {
    state = [captionOf(`${key}/word`, stateWord(said ?? {}, undefined))];
  }
  return lineOf(key, [
    ...state,
    row === undefined && system !== undefined
      ? Label({ key: `${key}/system`, tone: systemTone(system), text: system.name ?? system.slug })
      : undefined,
    ...(parent === undefined
      ? []
      : [
          Text({ key: `${key}/part-of`, text: "part of" }),
          issueChip(`${key}/parent`, parent, undefined, place),
        ]),
  ]);
}

/**
 * What waits on an issue, and what it waits on.
 * @param {string} key  the entry's
 * @param {Subject} args  the issue, which gives subject and row
 * @param {WaitsGraph} graph
 * @param {(number: number, repo?: string) => string | undefined} titleOf
 * @param {Model.WorkBoard} model
 * @param {Place} place
 * @returns {readonly (BoardElement | undefined)[]}
 */
function waitsOf(key, { subject, row }, graph, titleOf, model, place) {
  // A wait of an issue on itself is left out.
  const waitsOn = (row?.waitsOn ?? []).filter(({ issue, repo }) => selectionKey(repo ?? place.repo, issue) !== subject);
  const waited = graph.up.has(subject);
  if (!waited && waitsOn.length === 0) {
    return [];
  }
  const line = `${key}/waits-on`;
  const words = waited
    ? waitingWords(reach(graph, subject), ", directly or through others; ")
    : "nothing on this board";
  const issues = waitsOn.map((dependency) => {
    const { issue, repo } = dependency;
    const at = `${line}/${issueIdentity(issue, repo, place.repo)}`;
    const own = repo === undefined ? model.rows.find((one) => one.issue === issue) : undefined;
    return titleLine(at, { number: issue, repo, title: titleOf(issue, repo) }, place, {
      after: [captionOf(`${at}/state`, stateWord(dependency, own))],
    });
  });
  return [
    Text({ key: `${key}/waiting`, text: `Waiting on it: ${words}` }),
    issues.length === 0
      ? undefined
      : Group({ key: line, children: [Text({ key: `${line}/words`, text: "It waits on" }), ...issues] }),
  ];
}

/**
 * The issues the board lets a reader select, each once: its Rows, the tree's issues with none, those only a wait
 * names, and those only the Context lists.
 * @param {Model.WorkBoard} model
 * @param {Forest} args  the board's issue tree, which gives nodes and roots
 * @param {WaitsGraph} graph
 * @returns {readonly Subject[]}
 */
function subjectsOf(model, { nodes, roots }, graph) {
  const items = model.roadmap.flatMap((entry) => entry.items);
  // The first title the data gives each issue beside its Row's, by its key, in the order the tree takes them: one that
  // names an issue may give none.
  /** @type {Map<string, string>} */
  const contextTitles = new Map();
  /**
   * @param {{ readonly issue?: number; readonly repo?: string; readonly title?: string }} args  what the data says of
   *   the issue, which gives issue, repo and title
   */
  const noteTitle = ({ issue, repo, title }) => {
    const key = issue === undefined ? undefined : selectionKey(repo ?? model.repo, issue);
    if (key !== undefined && title !== undefined && !contextTitles.has(key)) {
      contextTitles.set(key, title);
    }
  };
  for (const said of [model.groups, model.roadmap, items, model.unscheduled]) {
    said.forEach(noteTitle);
  }
  /** @type {Map<string, Subject>} */
  const subjects = new Map();
  /**
   * @param {Issue} args  the issue, which gives number, repo and title
   * @param {Omit<Subject, keyof Issue | "subject" | "identity">} [more]
   */
  const add = ({ number, repo, title }, more) => {
    const subject = selectionKey(repo ?? model.repo, number);
    if (!subjects.has(subject)) {
      subjects.set(subject, {
        number,
        repo,
        title: title ?? contextTitles.get(subject),
        subject,
        identity: issueIdentity(number, repo, model.repo),
        ...more,
      });
    }
  };
  const byIdentity = new Map(nodes.map((node) => [node.identity, node]));
  for (const row of model.rows) {
    add(asIssue(row), { row, node: byIdentity.get(`#${row.issue}`), system: row.system });
  }
  const listed = new Map(model.unscheduled.map(({ issue, system }) => [issue, system]));
  for (const node of depthFirst(roots)) {
    add(node, { node, system: node.repo === undefined ? listed.get(node.number) : undefined });
  }
  for (const { node } of rankedWaits(graph)) {
    const { number, repo, entry } = node;
    add({ number, repo }, { said: entry ?? {}, system: repo === undefined ? listed.get(number) : undefined });
  }
  for (const { issue, repo, title, ...said } of items) {
    add({ number: issue, repo, title }, { said, system: repo === undefined ? listed.get(issue) : undefined });
  }
  for (const { issue, title, system } of model.unscheduled) {
    add({ number: issue, title }, { system });
  }
  return [...subjects.values()];
}
//endregion

//region A day
/**
 * The entry of a day of the flow: what was filed and landed on it.
 * @param {FlowDay} args  the day, which gives day, filed, landed, filedTotal and landedTotal
 * @param {Place} place
 * @returns {InspectorEntry}
 */
function dayEntry({ day, filed, landed, filedTotal, landedTotal }, place) {
  const key = `about/${formatDay(day)}`;
  const counts = joined([
    filed.length === 0 ? undefined : `${filed.length} filed`,
    landed.length === 0 ? undefined : `${landed.length} landed`,
  ]);
  const open = `open on this board at the day's end: ${filedTotal - landedTotal} of ${filedTotal} filed by then.`;
  /** @param {string} name @param {string} words @param {readonly Model.Row[]} rows */
  const list = (name, words, rows) =>
    rows.length === 0
      ? []
      : [
          Text({ key: `${key}/${name}`, text: words }),
          ...rows.map((row) => titleLine(`${key}/${name}/#${row.issue}`, asIssue(row), place)),
        ];
  return {
    subject: dayKey(day),
    text: dayWords(day),
    children: kept([
      captionOf(`${key}/kicker`, "issues on this board · one day"),
      Text({ key: `${key}/counts`, text: `${counts}; ${open}` }),
      ...list("filed", "Filed that day", filed),
      ...list("landed", "Landed that day", landed),
    ]),
  };
}
//endregion

/**
 * The entries of the inspector: one for each issue and each day that stands on the board as a subject.
 * @param {Model.WorkBoard} model
 * @param {Forest} forest  the board's issue tree
 * @param {WaitsGraph} graph  the board's waits
 * @param {Place} place
 * @returns {readonly InspectorEntry[]}
 */
export function inspectorOf(model, forest, graph, place) {
  const parentOf = parentsOf(model);
  const listed = roadmapParents(model);
  const subjects = subjectsOf(model, forest, graph);
  const titles = new Map(subjects.map(({ subject, title }) => [subject, title]));
  /** @param {number} number @param {string} [repo] */
  const titleOf = (number, repo) => titles.get(selectionKey(repo ?? model.repo, number));
  const issues = subjects.map((subject) => {
    const { number, repo, title, identity, row } = subject;
    const key = `about/${identity}`;
    const words = titleWords(title);
    const parent = repo === undefined ? parentOf(number) : listed.get(identity)?.issue;
    return {
      subject: subject.subject,
      text: words === undefined ? identity : `${issueLabel(number, repo, model.repo)} ${words}`,
      children: kept([
        titleLine(`${key}/title`, { number, repo, title }, place),
        stateLine(`${key}/state`, subject, parent, model, place),
        ...(row === undefined ? [] : runOf(key, row)),
        ...waitsOf(key, subject, graph, titleOf, model, place),
      ]),
    };
  });
  return [...issues, ...flowModel(model).days.map((day) => dayEntry(day, place))];
}
