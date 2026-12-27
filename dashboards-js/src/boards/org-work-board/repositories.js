// The Tab Repositories of an org work board: a Panel for each repository, those of a sub-organization in a Panel of its
// own, with where the repository's data was read from, its figures, its flow and its runs as the repository work board
// draws them, by the colours of its own systems. Every function here is pure.
import { openLink } from "../../elements/actions.js";
import { Chip, CodeLabel, Disclosure, Panel, Tab, Text } from "../../elements/elements.js";
import { boardLink, fileUrl, githubUrl } from "../links.js";
import { captionOf, factGroup, kept, lineOf, momentText } from "../parts.js";
import { flowOf } from "../runs/flow.js";
import { ROW_STATES, shownState } from "../runs/states.js";
import { runsOf } from "../runs/tree.js";
import { systemsLegend } from "../systems.js";
import { counted, joined } from "../words.js";

/** @import { Action, BoardElement, PanelElement, TabElement } from "../../elements/types.js" */
/** @import { Inspected } from "../runs/inspector.js" */
/** @import { RowState } from "../runs/states.js" */
/** @import { Row } from "../runs/types.js" */
/** @import { Organization, OrgWorkBoard, Repository } from "./types.js" */

const LEDE = "Each repository's work-board data at the time stamped above; a run's live state is on its own board.";
const LIVE_LEDE =
  "Each repository's runs are read from its checkout's live data; a run's own detail is on its own board.";
// How many characters of a commit are shown.
const COMMIT_LENGTH = 7;

/** @param {number} count */
const repositoriesWords = (count) => counted(count, "repository", "repositories");

//region A repository's head
/**
 * The repository's name, and its default branch with the commit at its end.
 * @param {string} key  the Panel's
 * @param {Repository} args  the repository, which gives repo, defaultBranch and head
 * @returns {BoardElement | undefined}
 */
function headLine(key, { repo, defaultBranch, head }) {
  const line = `${key}/head`;
  const branch = `${line}/branch`;
  // The characters are counted whole, so that the cut leaves no half of a pair.
  const commit = head === undefined ? "" : ` @ ${[...head].slice(0, COMMIT_LENGTH).join("")}`;
  return lineOf(line, [
    Text({ key: `${line}/name`, action: openLink({ href: githubUrl(repo) }), text: repo }),
    defaultBranch === undefined
      ? undefined
      : factGroup(branch, "default branch", [CodeLabel({ key: `${branch}/name`, text: `${defaultBranch}${commit}` })]),
  ]);
}

/**
 * Where the repository's data was read from, and how recent it is.
 * @param {string} key  the Panel's
 * @param {Repository} args  the repository, which gives source and board
 * @returns {BoardElement | undefined}  undefined for a repository with data whose source is not given
 */
function sourceLine(key, { source, board }) {
  const line = `${key}/source`;
  if (source === undefined) {
    return board === undefined ? captionOf(`${line}/none`, "no work-board data yet") : undefined;
  }
  const { file, view, generated, asOf } = source;
  let words = "read from its work-board data";
  if (view === "live") {
    words = "read from its live view";
  } else if (view === "committed") {
    words = "read from its committed repository work board";
  }
  return lineOf(line, [
    Text({ key: `${line}/words`, text: words }),
    file === undefined ? undefined : CodeLabel({ key: `${line}/file`, text: file }),
    generated === undefined
      ? undefined
      : factGroup(`${line}/generated`, "generated", [momentText(`${line}/generated/at`, generated)]),
    asOf === undefined
      ? undefined
      : factGroup(`${line}/tracker`, "tracker as of", [momentText(`${line}/tracker/at`, asOf)]),
  ]);
}

/**
 * The repository's own boards, each where the data gives something to open.
 * @param {string} key  the Panel's
 * @param {Repository} args  the repository, which gives repo, defaultBranch, links and board
 * @returns {BoardElement | undefined}
 */
function linksLine(key, { repo, defaultBranch, links, board }) {
  const line = `${key}/links`;
  /** @param {string} name @param {string} text @param {Action | undefined} action */
  const link = (name, text, action) =>
    action === undefined ? undefined : Text({ key: `${line}/${name}`, action, text });
  const page = { path: "docs/plans/index.html", ...(defaultBranch === undefined ? {} : { ref: defaultBranch }) };
  const stateBoard = fileUrl(repo, defaultBranch, links.repoBoard);
  return lineOf(line, [
    link(
      "work-board",
      "repository work board",
      board === undefined ? undefined : boardLink(repo, page, "board.json"),
    ),
    link(
      "state-board",
      "repository state board",
      stateBoard === undefined ? undefined : openLink({ href: stateBoard }),
    ),
  ]);
}

/**
 * The repository's figures, each but the first where its count is over 0.
 * @param {string} key  the Panel's
 * @param {readonly Row[]} rows
 * @param {number} unlinked  how many of its issue boards GitHub does not hold yet
 * @returns {BoardElement | undefined}
 */
function figuresLine(key, rows, unlinked) {
  const line = `${key}/figures`;
  /** @param {string} name @param {RowState} state @param {string} words */
  const shown = (name, state, words) => {
    const count = rows.filter((row) => shownState(row) === state).length;
    const { tone, planned } = ROW_STATES[state];
    return count === 0
      ? undefined
      : Chip({
          key: `${line}/${name}`,
          tone,
          ...(planned === true ? { state: "planned" } : {}),
          text: `${count} ${words}`,
        });
  };
  const active = rows.filter((row) => row.active).length;
  return lineOf(line, [
    Chip({ key: `${line}/runs`, text: counted(rows.length, "run") }),
    shown("landed", "landed", "landed"),
    active === 0 ? undefined : Chip({ key: `${line}/active`, text: `${active} active now` }),
    shown("waiting", "halted", "waiting on you"),
    shown("next", "next", "up next"),
    unlinked === 0
      ? undefined
      : Chip({
          key: `${line}/unlinked`,
          text: `${counted(unlinked, "board")} not on GitHub yet`,
        }),
  ]);
}
//endregion

//region The Panels
/**
 * What the Panel of a repository with work-board data of its own shows of it: its flow, where it has a Row, and its
 * runs with the colours of their systems.
 * @param {string} key  the Panel's
 * @param {Repository} args  the repository, which gives name
 * @param {Inspected} board
 * @returns {readonly (BoardElement | undefined)[]}
 */
function runsIn(key, { name }, { model, forest, place, flow, setting }) {
  const slugs = model.rows.filter(({ systemArchived }) => !systemArchived).map(({ system }) => system);
  const archived = model.rows.some(({ systemArchived }) => systemArchived);
  return [
    model.rows.length === 0 ? undefined : flowOf(flow, setting, place),
    Disclosure({
      key: `${key}/runs`,
      text: `${name}, ${counted(model.rows.length, "run")}`,
      open: true,
      children: kept([
        ...runsOf(model, forest, place),
        systemsLegend(`${key}/runs/legend/systems`, model, slugs, archived),
      ]),
    }),
  ];
}

/**
 * The Panel of a repository.
 * @param {Repository} repository
 * @param {Inspected | undefined} board  what it is drawn from; undefined for one with no work-board data
 * @returns {PanelElement}
 */
function repositoryPanel(repository, board) {
  const key = `repository/${repository.repo}`;
  return Panel({
    key,
    text: repository.name,
    children: kept([
      headLine(key, repository),
      sourceLine(key, repository),
      linksLine(key, repository),
      ...(board === undefined
        ? [captionOf(`${key}/none`, "no runs recorded")]
        : [
            figuresLine(key, board.model.rows, repository.unlinked.length),
            ...runsIn(key, repository, board),
          ]),
    ]),
  });
}

/**
 * The Panel of a sub-organization, with its repositories' Panels.
 * @param {Organization} args  the sub-organization, which gives owner, parent and repositories
 * @param {readonly PanelElement[]} panels
 * @returns {PanelElement}
 */
function organizationPanel({ owner, parent, repositories }, panels) {
  const key = `organization/${owner}`;
  const words = joined([
    parent === undefined ? undefined : `sub-organization of ${parent}`,
    repositoriesWords(repositories.length),
  ]);
  return Panel({
    key,
    text: owner,
    children: kept([
      lineOf(`${key}/line`, [
        Text({ key: `${key}/line/owner`, action: openLink({ href: githubUrl(owner) }), text: owner }),
        captionOf(`${key}/line/words`, words),
      ]),
      ...panels,
    ]),
  });
}
//endregion

/**
 * The Tab Repositories: how many repositories the organization has on the board, a Panel for each of them, then a Panel
 * for each sub-organization with those of its own, and how the Panels' colours are read.
 * @param {OrgWorkBoard} model
 * @param {ReadonlyMap<string, Inspected>} boards  what each repository with work-board data is drawn from, by its
 *   <owner>/<name>
 * @returns {TabElement}
 */
export function repositoriesTab({ organization, live, repositories, organizations }, boards) {
  /** @param {readonly Repository[]} listed */
  const panelsOf = (listed) => listed.map((repository) => repositoryPanel(repository, boards.get(repository.repo)));
  const heading =
    "Every run in every repository, each repository's issues as a tree of its sub-issue chain, then the rest by age";
  const colours =
    "Each repository Panel's colours are its own registry's: read a colour inside its Panel, by the Legend at its foot";
  return Tab({
    key: "tab/repositories",
    text: "Repositories",
    children: kept([
      Text({ key: "repositories/heading", text: heading, role: "heading" }),
      Text({ key: "repositories/lede", text: live ? LIVE_LEDE : LEDE }),
      captionOf("repositories/count", `${organization} · ${repositoriesWords(repositories.length)}`),
      ...panelsOf(repositories),
      ...organizations.map((listed) => organizationPanel(listed, panelsOf(listed.repositories))),
      captionOf("repositories/colours", colours),
    ]),
  });
}
