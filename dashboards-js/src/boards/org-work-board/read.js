// The data of an org work board, of the schema org-work-board/1 or org-work-board/2, read and checked into the model of
// types.js, or every problem of it. A field is required only where the board needs it to say which organization,
// repository or issue it speaks of; null, an empty string and white space alone read as left out, and a field no reader
// names is left unread, whatever it holds. A repository's own work-board data stands within the document and is read by
// the reader of that data, at its place. The module is pure: it changes nothing of its argument and throws for no JSON
// value.
import {
  MAX_LEVELS,
  checkOnce,
  countFrom,
  holds,
  isName,
  isObject,
  listOf,
  made,
  modelled,
  numberedOf,
  objectOf,
  onceBy,
  present,
  readDocument,
  readFlag,
  readMoment,
  readName,
  readRepository,
  readText,
  wrongForm,
} from "../reading.js";
import { forestOf } from "../runs/forest.js";
import { WORK_BOARD_SCHEMA, workBoardReader } from "../runs/read.js";

/** @import { Path, Reader } from "../reading.js" */
/** @import * as Model from "./types.js" */

/**
 * A repository with its place in the document.
 * @typedef {{ readonly read: Model.Repository; readonly path: Path }} Placed
 */

/** The schema names an org work board's data carries, read alike. */
export const SCHEMAS = Object.freeze(["org-work-board/1", "org-work-board/2"]);

/** @type {readonly never[]} */
const NONE = Object.freeze([]);

//region A repository
/**
 * The reader of a repository's own work-board data, with its issue tree.
 * @param {string} repo  the repository, "" where its entry does not name it
 * @returns {Reader<NonNullable<Model.Repository["board"]>>}
 */
function boardReader(repo) {
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    if (isObject(value)) {
      if (!holds(value, "schema")) {
        found.push({ rule: "field-required", path, message: 'must hold the field "schema"' });
        return undefined;
      }
      if (value["schema"] !== WORK_BOARD_SCHEMA) {
        return wrongForm(JSON.stringify(WORK_BOARD_SCHEMA), value["schema"], [...path, "schema"], found);
      }
    }
    const before = found.length;
    const model = workBoardReader(repo)(value, path, found);
    if (model === undefined) {
      return undefined;
    }
    // A tree is made of data with no fault alone.
    const forest = found.length === before ? forestOf(model) : undefined;
    if (found.length === before && forest === undefined) {
      const message = `must nest no deeper than ${MAX_LEVELS} levels`;
      found.push({ rule: "tree-depth", path: [...path, "rows"], message });
    }
    if (repo !== "" && model.repo !== undefined && model.repo !== repo) {
      wrongForm(JSON.stringify(repo), model.repo, [...path, "repo"], found);
    }
    return forest === undefined ? undefined : Object.freeze({ model, forest });
  };
}

const readPages = numberedOf(objectOf({ path: readText, ref: readText }));
const readUnlinked = onceBy(
  made(
    objectOf({ issue: countFrom(1), path: readText }, ["issue"]),
    (read) => /** @type {Model.Unlinked} */ (modelled(read)),
  ),
  ({ issue }) => (issue === undefined ? undefined : [`#${issue}`, "issue"]),
);
const readSource = objectOf({ file: readText, view: readText, generated: readMoment, asOf: readMoment });
const readLinks = objectOf({ repoBoard: readText, readme: readText });

/**
 * Reads a repository, with its place.
 * @type {Reader<Placed>}
 */
function readEntry(value, path, found) {
  // The data within is read for its repository, which stands before or after it in the entry.
  const names = ["owner", "name"].map((field) => {
    const name = isObject(value) && Object.hasOwn(value, field) ? value[field] : undefined;
    return typeof name === "string" && isName(name) ? name : "";
  });
  const repo = names.includes("") ? "" : names.join("/");
  const read = objectOf(
    {
      owner: readName,
      name: readName,
      defaultBranch: readText,
      head: readText,
      source: readSource,
      links: readLinks,
      boards: readPages,
      unlinked: readUnlinked,
      board: boardReader(repo),
    },
    ["owner", "name"],
  )(value, path, found);
  return read === undefined
    ? undefined
    : { read: modelled({ links: Object.freeze({}), boards: NONE, unlinked: NONE, ...read, repo }), path };
}
//endregion

//region The document
const readRepositories = listOf(readEntry);
const readOrganizations = onceBy(
  objectOf({ owner: readName, parent: readText, repositories: readRepositories }, ["owner"]),
  ({ owner }) => (owner === undefined ? undefined : [owner.toLowerCase(), "owner"]),
);
const readNotShown = onceBy(
  made(
    objectOf({ repository: readRepository, why: readText }, ["repository"]),
    (read) => /** @type {Model.NotShown} */ (modelled(read)),
  ),
  ({ repository }) => (repository === undefined ? undefined : [repository.toLowerCase(), "repository"]),
);

/** @param {readonly Placed[]} [placed] */
const repositoriesOf = (placed = NONE) => Object.freeze(placed.map(({ read }) => read));

/**
 * The reader of a whole document.
 * @type {Reader<Model.OrgWorkBoard>}
 */
const readBoard = made(
  objectOf(
    {
      organization: readName,
      generated: readMoment,
      live: readFlag,
      repositories: readRepositories,
      organizations: readOrganizations,
      notShown: readNotShown,
    },
    ["organization"],
  ),
  ({ repositories, organizations = NONE, ...read }, _, found) => {
    // A repository stands once on the board, whichever organization it is listed under.
    checkOnce(
      [...(repositories ?? NONE), ...organizations.flatMap((organization) => organization.repositories ?? NONE)],
      ({ read: { repo } }) => (repo === "" ? undefined : repo.toLowerCase()),
      ({ path }) => [...path, "name"],
      found,
      "on the board",
    );
    return modelled({
      live: false,
      notShown: NONE,
      ...read,
      repositories: repositoriesOf(repositories),
      organizations: Object.freeze(
        organizations.map((organization) =>
          Object.freeze({ ...organization, repositories: repositoriesOf(organization.repositories) }),
        ),
      ),
    });
  },
);

/**
 * The model of an org work board's data, or every problem of it. It is pure: the document is left as it was, and it
 * throws for no JSON value.
 * @param {unknown} document  the data, parsed
 * @returns {import("../../kinds/types.js").Outcome<Model.OrgWorkBoard>}  a success with the model, frozen at every
 *   depth, or a failure with the problems in the order of the document: data-document alone for a value that is no
 *   object, names no schema or names another than the two; else field-required, field-type, field-form, entry-once and,
 *   for issues nested deeper than 32 levels in a repository whose own data reads with no problem, tree-depth
 */
export function readOrgBoard(document) {
  return readDocument(document, SCHEMAS, () => readBoard);
}
//endregion
