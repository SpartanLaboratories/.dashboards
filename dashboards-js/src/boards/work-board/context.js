// What stands under the Tabs of a repository work board: the Context, three Cards of its roadmap, its open issues on no
// roadmap and its documents; the footer's line on the file the board is made from; and the Legend of its systems'
// colours. Every function here is pure.
import { openFile } from "../../elements/actions.js";
import { Card, CodeLabel, Group, Panel, Text } from "../../elements/elements.js";
import { grid } from "../../elements/placements.js";
import { fileAction, issueIdentity, selectionKey } from "../links.js";
import { boxEntry, captionOf, kept, legendOf, lineOf, momentText, sampleBox, titleLine } from "../parts.js";
import { counted, joined } from "../words.js";
import { asIssue, systemOf } from "./row.js";
import { closedWord, systemTone } from "./states.js";

/** @import { Action, BoardElement, LegendElement, PanelElement, Tone } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { WorkBoard } from "./types.js" */

//region The Cards
/**
 * A Card's first line: how many it lists, and how recent the tracker's data is.
 * @param {string} key  the Card's
 * @param {string} count
 * @param {WorkBoard} args  the board's model, which gives asOf
 * @returns {BoardElement | undefined}
 */
function countLine(key, count, { asOf }) {
  const line = `${key}/count`;
  return lineOf(line, [
    Text({ key: `${line}/words`, text: count }),
    asOf === undefined ? undefined : momentText(`${line}/as-of`, asOf),
  ]);
}

/**
 * The Card of the roadmap: each of its entries and the issues it lists, with their state on the tracker.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {BoardElement}
 */
function roadmapCard(model, place) {
  const key = "context/roadmap";
  const { roadmap, repo: own } = model;
  const entries = roadmap.flatMap((entry) => {
    const line = `${key}/#${entry.issue}`;
    const items = entry.items.map((item) => {
      const { issue, repo, title, state, stateReason } = item;
      const at = `${line}/${issueIdentity(issue, repo, own)}`;
      const said = closedWord(state, stateReason) ?? state?.toLowerCase();
      return titleLine(at, { number: issue, repo, title }, place, {
        subject: selectionKey(repo ?? own, issue),
        after: [captionOf(`${at}/state`, said)],
      });
    });
    return [titleLine(line, asIssue(entry), place, { subject: selectionKey(own, entry.issue) }), ...items];
  });
  const none = Text({ key: `${key}/none`, text: "No tracking issue is open." });
  return Card({
    key,
    text: "Roadmap",
    children: kept([
      countLine(key, counted(roadmap.length, "item"), model),
      ...(entries.length === 0 ? [none] : entries),
    ]),
  });
}

/**
 * The Card of the open issues on no roadmap, each with its system's colour and its labels.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {BoardElement}
 */
function unscheduledCard(model, place) {
  const key = "context/unscheduled";
  const issues = model.unscheduled.map((issue) => {
    const line = `${key}/#${issue.issue}`;
    const labels = joined(issue.labels);
    return titleLine(line, asIssue(issue), place, {
      subject: selectionKey(model.repo, issue.issue),
      before: [sampleBox(`${line}/system`, systemTone(systemOf(model, issue.system)))],
      after: [captionOf(`${line}/labels`, labels === "" ? undefined : labels)],
    });
  });
  const none = Text({ key: `${key}/none`, text: "Every open issue sits on a roadmap item." });
  return Card({
    key,
    text: "Unscheduled issues",
    children: kept([countLine(key, `${issues.length} open`, model), ...(issues.length === 0 ? [none] : issues)]),
  });
}

/**
 * A line of a document: its name, which opens it where it can, and what it is.
 * @param {string} key
 * @param {string} name
 * @param {Action | undefined} action
 * @param {string} what
 * @returns {BoardElement | undefined}
 */
function documentLine(key, name, action, what) {
  return lineOf(key, [
    Text({ key: `${key}/name`, ...(action === undefined ? {} : { action }), text: name }),
    Text({ key: `${key}/what`, text: what }),
  ]);
}

/**
 * The Card of the documents: the repository's state board, the README of its plans, and each issue board.
 * @param {WorkBoard} args  the board's model, which gives rows, links, live and repo
 * @param {Place} place
 * @returns {BoardElement}
 */
function documentsCard({ rows, links, live, repo }, place) {
  const key = "context/documents";
  /** @param {string | undefined} address @param {string} path */
  const actionOf = (address, path) => {
    if (links === undefined) {
      // A board written before its data named the two has them at their old places.
      return openFile({ path });
    }
    return address === undefined ? undefined : fileAction(address, live !== undefined);
  };
  const board = actionOf(links?.repoBoard, "docs/dashboards/index.html");
  const readme = actionOf(links?.readme, "docs/plans/README.md");
  const boards = rows
    .filter((row) => row.board !== undefined)
    .map((row) => {
      const line = `${key}/#${row.issue}`;
      return titleLine(line, asIssue(row), place, {
        subject: selectionKey(repo, row.issue),
        after: [Text({ key: `${line}/what`, text: "issue board" })],
      });
    });
  return Card({
    key,
    text: "Plans and documents",
    children: kept([
      documentLine(`${key}/state-board`, "Repository state board", board, "the repository as built"),
      documentLine(`${key}/readme`, "docs/plans/README.md", readme, "how to read an issue board"),
      ...boards,
    ]),
  });
}
//endregion

/**
 * The Context: its three Cards.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {PanelElement}
 */
export function contextPanel(model, place) {
  const cards = [roadmapCard(model, place), unscheduledCard(model, place), documentsCard(model, place)];
  return Panel({
    key: "context",
    text: "Context",
    children: [Group({ key: "context/cards", place: grid({ columns: 3 }), children: cards })],
  });
}

/**
 * The footer's line on the file the board is made from, and what is right where the two differ.
 * @param {WorkBoard} args  the board's model, which gives live
 * @returns {readonly BoardElement[]}
 */
export function footerLine({ live }) {
  const path = live === undefined ? "docs/plans/board.json" : "docs/plans/.live/board.json";
  const key = "footer/line";
  return kept([
    lineOf(key, [
      Text({ key: `${key}/words`, text: "Corresponds to" }),
      CodeLabel({ key: `${key}/file`, action: openFile({ path }), text: path }),
    ]),
    Text({
      key: "footer/authority",
      text: "Code and the Markdown beside this board are authoritative on any conflict.",
    }),
  ]);
}

//region The board's Legend
/** @type {readonly Tone[]} */
const TONES = Object.freeze([
  "system-1",
  "system-2",
  "system-3",
  "system-4",
  "system-5",
  "system-6",
  "system-7",
  "system-8",
  "system-9",
  "system-10",
  "system-11",
  "system-12",
  "plain",
  "neutral",
]);

/**
 * The Legend of the colours the Rows and the Context drew systems in.
 * @param {WorkBoard} model
 * @returns {LegendElement | undefined}  undefined for a board that drew none
 */
export function systemsLegend(model) {
  const key = "legend/systems";
  /** @type {Map<Tone, Set<string>>} */
  const names = new Map();
  for (const { system: slug } of [...model.rows.filter((row) => !row.systemArchived), ...model.unscheduled]) {
    const system = systemOf(model, slug);
    const tone = systemTone(system);
    const name = tone === "neutral" ? "no system colour" : (system?.top ?? system?.name ?? system?.slug ?? "");
    names.set(tone, (names.get(tone) ?? new Set()).add(name));
  }
  const archived = "⊟ archived, its system is archived: no longer developed, no colour of its own";
  return legendOf(key, "Systems", [
    ...TONES.map((tone) => {
      const drawn = names.get(tone);
      return drawn === undefined ? undefined : boxEntry(`${key}/${tone}`, { tone }, [...drawn].join(", "));
    }),
    model.rows.some(({ systemArchived }) => systemArchived)
      ? boxEntry(`${key}/archived`, { tone: "neutral" }, archived)
      : undefined,
  ]);
}
//endregion
