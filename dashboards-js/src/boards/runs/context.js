// The lines of the Context's Cards that the boards of runs share: how many a Card lists, a repository's roadmap, its
// open issues on no roadmap, its issue boards and a document. Each is given its key and its place; which Cards hold
// them, and what a Card says where it has none, is each kind's. Every function here is pure.
import { Text } from "../../elements/elements.js";
import { closedWord } from "../dependencies.js";
import { issueIdentity, selectionKey } from "../links.js";
import { captionOf, lineOf, momentText, sampleBox, titleLine } from "../parts.js";
import { systemOf, systemTone } from "../systems.js";
import { joined } from "../words.js";
import { asIssue } from "./row.js";

/** @import { Action, BoardElement } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Moment, Row, WorkBoard } from "./types.js" */

/**
 * A Card's first line: how many it lists, and how recent the tracker's data is.
 * @param {string} key  the Card's
 * @param {string} count
 * @param {Moment | undefined} [asOf]
 * @returns {BoardElement | undefined}
 */
export function countLine(key, count, asOf) {
  const line = `${key}/count`;
  return lineOf(line, [
    Text({ key: `${line}/words`, text: count }),
    asOf === undefined ? undefined : momentText(`${line}/as-of`, asOf),
  ]);
}

/**
 * An issue's state on the tracker, as a caption.
 * @param {string} key  its line's
 * @param {{ readonly state?: string; readonly stateReason?: string }} args  what the data says of the issue, which
 *   gives state and stateReason
 * @returns {BoardElement | undefined}
 */
function stateCaption(key, { state, stateReason }) {
  return captionOf(`${key}/state`, closedWord(state, stateReason) ?? state?.toLowerCase());
}

/**
 * The roadmap of a repository: each of its tracking issues, then the issues it lists, these with their state on the
 * tracker.
 * @param {string} key  what each line's key begins with
 * @param {WorkBoard} model
 * @param {Place} place  the repository's own
 * @param {{ readonly entryStates?: boolean }} [options]  entryStates, whether a tracking issue's line says its own
 *   state too, false when left out
 * @returns {readonly BoardElement[]}
 */
export function roadmapLines(key, model, place, { entryStates = false } = {}) {
  const { roadmap, repo: own } = model;
  return roadmap.flatMap((entry) => {
    const line = `${key}/#${entry.issue}`;
    const items = entry.items.map((item) => {
      const { issue, repo, title } = item;
      const at = `${line}/${issueIdentity(issue, repo, own)}`;
      return titleLine(at, { number: issue, repo, title }, place, {
        subject: selectionKey(repo ?? own, issue),
        after: [stateCaption(at, item)],
      });
    });
    const head = titleLine(line, asIssue(entry), place, {
      subject: selectionKey(own, entry.issue),
      after: [entryStates ? stateCaption(line, entry) : undefined],
    });
    return [head, ...items];
  });
}

/**
 * The open issues of a repository on no roadmap, each with its system's colour and its labels.
 * @param {string} key  what each line's key begins with
 * @param {WorkBoard} model
 * @param {Place} place  the repository's own
 * @returns {readonly BoardElement[]}
 */
export function unscheduledLines(key, model, place) {
  return model.unscheduled.map((issue) => {
    const line = `${key}/#${issue.issue}`;
    const labels = joined(issue.labels);
    return titleLine(line, asIssue(issue), place, {
      subject: selectionKey(model.repo, issue.issue),
      before: [sampleBox(`${line}/system`, systemTone(systemOf(model, issue.system)))],
      after: [captionOf(`${line}/labels`, labels === "" ? undefined : labels)],
    });
  });
}

/**
 * The issue boards of some Rows of a repository.
 * @param {string} key  what each line's key begins with
 * @param {readonly Row[]} rows  those whose board is listed
 * @param {Place} place  the repository's own
 * @returns {readonly BoardElement[]}  a line for each Row, in their order
 */
export function boardLines(key, rows, place) {
  return rows.map((row) => {
    const line = `${key}/#${row.issue}`;
    return titleLine(line, asIssue(row), place, {
      subject: selectionKey(place.repo, row.issue),
      after: [Text({ key: `${line}/what`, text: "issue board" })],
    });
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
export function documentLine(key, name, action, what) {
  return lineOf(key, [
    Text({ key: `${key}/name`, ...(action === undefined ? {} : { action }), text: name }),
    Text({ key: `${key}/what`, text: what }),
  ]);
}
