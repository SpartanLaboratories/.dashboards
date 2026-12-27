// What stands under the Tabs of an org work board: the Context, which is four Cards: the roadmap of every
// repository, its open issues on no roadmap, its boards and documents, and the repositories the board does not show;
// with the Legend of the colours the Cards draw. Every function here is pure.
import { openLink } from "../../elements/actions.js";
import { Card, Group, Panel, Text } from "../../elements/elements.js";
import { grid } from "../../elements/placements.js";
import { boardLink, fileUrl, githubUrl } from "../links.js";
import { captionOf, kept, legendOf, lineOf } from "../parts.js";
import { boardLines, countLine, documentLine, roadmapLines, unscheduledLines } from "../runs/context.js";
import { systemEntries } from "../systems.js";
import { counted } from "../words.js";
import { repositoriesOf } from "./places.js";

/** @import { Action, BoardElement, PanelElement } from "../../elements/types.js" */
/** @import { Inspected } from "../runs/inspector.js" */
/** @import { OrgWorkBoard, Repository } from "./types.js" */

/**
 * A repository with work-board data, and what it is drawn from.
 * @typedef {{ readonly repository: Repository; readonly board: Inspected }} Drawn
 */

//region The Cards
/**
 * A Card whose lines stand under their repositories' names.
 * @param {string} name  its name in its key
 * @param {string} text  its heading
 * @param {string | undefined} count  how many it lists; undefined for a Card that counts nothing
 * @param {readonly Drawn[]} drawn
 * @param {(group: string, drawn: Drawn) => readonly (BoardElement | undefined)[]} linesOf  a repository's lines, given
 *   what their keys begin with; one with none is left out
 * @param {string} none  what stands where no repository has a line
 * @returns {BoardElement}
 */
function groupedCard(name, text, count, drawn, linesOf, none) {
  const key = `context/${name}`;
  const groups = drawn.flatMap((one) => {
    const group = `${key}/repository/${one.repository.repo}`;
    const lines = kept(linesOf(group, one));
    const heading = Text({ key: `${group}/name`, text: one.repository.name, role: "label" });
    return lines.length === 0 ? [] : [Group({ key: group, children: [heading, ...lines] })];
  });
  return Card({
    key,
    text,
    children: kept([
      count === undefined ? undefined : countLine(key, count),
      ...(groups.length === 0 ? [Text({ key: `${key}/none`, text: none })] : groups),
    ]),
  });
}

/**
 * The lines of a repository's boards and documents: its own work board; its state board and its README of plans, where
 * the data names them; and the issue boards this board can open.
 * @param {string} group  what the lines' keys begin with
 * @param {Drawn} args  the repository, which gives repository and board
 * @returns {readonly (BoardElement | undefined)[]}
 */
function documentsOf(group, { repository, board: { model, place } }) {
  const { repo, defaultBranch, links } = repository;
  /** @param {string} path @returns {Action | undefined} */
  const pageOf = (path) => {
    const href = fileUrl(repo, defaultBranch, path);
    return href === undefined ? undefined : openLink({ href });
  };
  const page = { path: "docs/plans/index.html", ...(defaultBranch === undefined ? {} : { ref: defaultBranch }) };
  const workBoard = boardLink(repo, page, "board.json");
  const { repoBoard, readme } = links;
  return [
    documentLine(`${group}/work-board`, "Repository work board", workBoard, "every run in the repository"),
    repoBoard === undefined
      ? undefined
      : documentLine(
          `${group}/state-board`,
          "Repository state board",
          pageOf(repoBoard),
          "the repository as built",
        ),
    readme === undefined
      ? undefined
      : documentLine(`${group}/readme`, "docs/plans/README.md", pageOf(readme), "how to read an issue board"),
    ...boardLines(group, model.rows.filter((row) => place.boardOf(row.issue) !== undefined), place),
  ];
}

/**
 * The Card of the repositories the board names and does not show.
 * @param {OrgWorkBoard} args  the board's model, which gives notShown
 * @returns {BoardElement}
 */
function notShownCard({ notShown }) {
  const key = "context/not-shown";
  const lines = notShown.map(({ repository, why }) => {
    const line = `${key}/repository/${repository}`;
    return lineOf(line, [
      Text({ key: `${line}/name`, action: openLink({ href: githubUrl(repository) }), text: repository }),
      captionOf(`${line}/why`, why),
    ]);
  });
  const none = Text({ key: `${key}/none`, text: "Every repository of the organization is shown." });
  return Card({
    key,
    text: "Not shown",
    children: kept([
      countLine(key, counted(notShown.length, "entry", "entries")),
      ...(lines.length === 0 ? [none] : lines),
    ]),
  });
}
//endregion

/**
 * The Context: its four Cards, and the Legend of the systems the open issues on no roadmap are drawn in the colours of.
 * @param {OrgWorkBoard} model
 * @param {ReadonlyMap<string, Inspected>} boards  what each repository with work-board data is drawn from, by its
 *   <owner>/<name>
 * @returns {PanelElement}
 */
export function contextPanel(model, boards) {
  const drawn = repositoriesOf(model).flatMap((repository) => {
    const board = boards.get(repository.repo);
    return board === undefined ? [] : [{ repository, board }];
  });
  /** @param {(board: Inspected) => readonly unknown[]} listOf */
  const total = (listOf) => drawn.reduce((sum, { board }) => sum + listOf(board).length, 0);
  const cards = [
    groupedCard(
      "roadmap",
      "Roadmap",
      counted(total((board) => board.model.roadmap), "tracking issue"),
      drawn,
      (group, { board }) => roadmapLines(group, board.model, board.place, { entryStates: true }),
      "No tracking issue is open.",
    ),
    groupedCard(
      "unscheduled",
      "Unscheduled issues",
      `${total((board) => board.model.unscheduled)} open`,
      drawn,
      (group, { board }) => unscheduledLines(group, board.model, board.place),
      "Every open issue sits on a roadmap item.",
    ),
    groupedCard(
      "documents",
      "Boards and documents",
      undefined,
      drawn,
      documentsOf,
      "No repository on this board has work-board data.",
    ),
    notShownCard(model),
  ];
  const colours = drawn.flatMap(({ repository, board }) =>
    systemEntries(
      `context/legend/repository/${repository.repo}`,
      board.model,
      board.model.unscheduled.map(({ system }) => system),
      { none: "no system recorded", before: `${repository.name}: ` },
    ),
  );
  return Panel({
    key: "context",
    text: "Context",
    children: kept([
      Group({ key: "context/cards", place: grid({ columns: 4 }), children: cards }),
      legendOf("context/legend", undefined, colours),
    ]),
  });
}
