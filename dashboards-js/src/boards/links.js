// What a board calls an issue, and where its links lead: an issue's identity, its label, its selection key and its
// address on GitHub; a pull request's address, and that of an owner, of a repository and of a file at a branch; a
// document's key; and the actions that open the board or the file an address of the data leads to, and the board of any
// repository by its page. An address is resolved to a path of the board's own repository, and one that leads nowhere in
// it opens nothing. Every function here is pure, and none throws for a string.
import { openBoard, openFile, openLink } from "../elements/actions.js";
import { DOCUMENT_KEY_MAX_LENGTH, matches } from "../elements/patterns.js";

/** @typedef {import("../elements/types.js").Action} Action */

const PLANS = "docs/plans/";
const LIVE = `${PLANS}.live/`;

//region Issues
/**
 * A repository's name without its owner.
 * @param {string} repo  <owner>/<name>
 * @returns {string}
 */
export function repoName(repo) {
  return repo.slice(repo.indexOf("/") + 1);
}

/**
 * An issue's identity on a board, which its elements' keys hold.
 * @param {number} number
 * @param {string | undefined} repo  its repository; undefined for the board's own
 * @param {string} own  the board's own repository
 * @returns {string}  #47 for an issue of the board's repository, <owner>/<name>#5 for one of another
 */
export function issueIdentity(number, repo, own) {
  return repo === undefined || repo === own ? `#${number}` : `${repo}#${number}`;
}

/**
 * An issue's label, as a board shows it.
 * @param {number} number
 * @param {string | undefined} repo  its repository; undefined for the board's own
 * @param {string} own  the board's own repository
 * @returns {string}  #47 for an issue of the board's repository, <name>#5 for one of another
 */
export function issueLabel(number, repo, own) {
  return repo === undefined || repo === own ? `#${number}` : `${repoName(repo)}#${number}`;
}

/**
 * The selection key of an issue, the same on every board.
 * @param {string} repo  its repository
 * @param {number} number
 * @returns {string}  <owner>/<name>#<number>
 */
export function selectionKey(repo, number) {
  return `${repo}#${number}`;
}

/**
 * An issue's address on GitHub.
 * @param {string} repo  its repository
 * @param {number} number
 * @returns {string}
 */
export function issueUrl(repo, number) {
  return `https://github.com/${repo}/issues/${number}`;
}

/**
 * A pull request's address on GitHub.
 * @param {string} repo  its repository
 * @param {number} number
 * @returns {string}
 */
export function pullUrl(repo, number) {
  return `https://github.com/${repo}/pull/${number}`;
}
//endregion

//region Files and repositories on GitHub
/**
 * The page of an owner or of a repository on GitHub.
 * @param {string} name  an owner, or <owner>/<name>
 * @returns {string}
 */
export function githubUrl(name) {
  return `https://github.com/${name}`;
}

/**
 * A path or a branch as an address writes it: each segment escaped, the '/' between two kept.
 * @param {string} path  well-formed text
 * @returns {string}
 */
function escaped(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

/**
 * The page GitHub shows of a file at a branch or commit.
 * @param {string} repo  its repository
 * @param {string | undefined} ref  the branch or the commit
 * @param {string | undefined} path  the file's path in the repository
 * @returns {string | undefined}  undefined where ref or path is not given, is no path of the contract's form or holds
 *   half of a surrogate pair
 */
export function fileUrl(repo, ref, path) {
  if (ref === undefined || path === undefined) {
    return undefined;
  }
  // encodeURIComponent throws for text that is not well-formed.
  const isWritten = [ref, path].every((text) => matches("path", text) && text.isWellFormed());
  return isWritten ? `${githubUrl(repo)}/blob/${escaped(ref)}/${escaped(path)}` : undefined;
}
//endregion

//region Paths and boards
// A name of a repository that a document's key writes with a '!' before it: one that begins with '.', '_' or '-', and
// one that Windows reserves (con, prn, aux, nul, com1 to com9, lpt1 to lpt9), alone or before its first dot.
//language=RegExp
const MARKED_NAME = /^(?:[._-]|(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$))/u;
// A character a scheme does not hold: anything but an ASCII letter, a digit, '+', '.' and '-'.
//language=RegExp
const NO_SCHEME_CHARACTER = /[^a-z0-9+.-]/iu;
// An ASCII letter, which a scheme begins with.
//language=RegExp
const LETTER = /^[a-z]/iu;

/**
 * The part of a data document's key that names its repository.
 * @param {string} repo  <owner>/<name>
 * @returns {string}  the two in lower case, with a '!' before a name the contract marks so
 */
export function keyPrefix(repo) {
  const [owner = "", name = ""] = repo.toLowerCase().split("/");
  return `${owner}/${MARKED_NAME.test(name) ? "!" : ""}${name}`;
}

/**
 * The scheme an address begins with.
 * @param {string} address
 * @returns {string | undefined}  in lower case, without its colon; undefined for an address with no colon, and for one
 *   where what stands before the first colon is no scheme
 */
function schemeOf(address) {
  const colon = address.indexOf(":");
  const scheme = address.slice(0, Math.max(colon, 0));
  return LETTER.test(scheme) && !NO_SCHEME_CHARACTER.test(scheme) ? scheme.toLowerCase() : undefined;
}

/**
 * Whether an address is relative: it has no scheme and begins with neither '/' nor '\'.
 * @param {string} address
 * @returns {boolean}
 */
function isRelative(address) {
  return schemeOf(address) === undefined && !address.startsWith("/") && !address.startsWith("\\");
}

/**
 * The path in the board's repository that an address of its data leads to: of a file: URL, the path from its last
 * /docs/plans/ on; of a relative address, the path below docs/plans/, or below docs/plans/.live/ on a live board. A
 * path below docs/plans/.live/view/ or docs/plans/.live/ reads as below docs/plans/. A relative address never leads out
 * of the board's own repository. The path of a file: URL is given as written, with any '.' or '..' segment it holds; no
 * openFile and no openBoard action takes such a segment, so an action of this module never leaves the repository.
 * @param {string} address
 * @param {boolean} live  whether the board is the live one
 * @returns {string | undefined}  undefined for an address with another scheme, one that begins with '/' or '\', a
 *   file: URL with no /docs/plans/ or with a '%' after it, and a relative one that leads out of the repository
 */
export function repositoryPath(address, live) {
  let path;
  if (schemeOf(address) === "file") {
    const at = address.lastIndexOf(`/${PLANS}`);
    path = at === -1 ? undefined : address.slice(at + 1);
    // In a URL a '%' begins an escaped character. The path is given as written, so one that holds a '%' would name
    // another file than the URL does.
    if (path === undefined || path.includes("%")) {
      return undefined;
    }
  } else if (isRelative(address)) {
    // The segments start at the board's folder, and a '..' with none left to take off leads out of the repository.
    /** @type {string[]} */
    const segments = (live ? LIVE : PLANS).split("/").slice(0, -1);
    for (const segment of address.split("/")) {
      if (segment === "..") {
        if (segments.pop() === undefined) {
          return undefined;
        }
      } else if (segment !== ".") {
        segments.push(segment);
      }
    }
    path = segments.join("/");
  } else {
    return undefined;
  }
  const below = [`${LIVE}view/`, LIVE].find((folder) => path.startsWith(folder));
  return below === undefined ? path : PLANS + path.slice(below.length);
}

/**
 * The document key of a file.
 * @param {string} repo  its repository
 * @param {string} path  its path in the repository
 * @returns {string | undefined}  undefined where the two make no key of the contract's form
 */
export function documentKey(repo, path) {
  const key = `${keyPrefix(repo)}/${path}`;
  // A key that matches is ASCII, so its length is its count of characters.
  return key.length <= DOCUMENT_KEY_MAX_LENGTH && matches("documentKey", key) ? key : undefined;
}

/**
 * The folder of a file, with its '/' at the end.
 * @param {string} path
 * @returns {string}  empty for a file at the root
 */
function folderOf(path) {
  return path.slice(0, path.lastIndexOf("/") + 1);
}

/**
 * The action that opens a file of the repository.
 * @param {string} path
 * @returns {Action | undefined}  undefined for a path an openFile action does not take
 */
function openPath(path) {
  return matches("path", path) ? openFile({ path }) : undefined;
}

/**
 * The action that opens the issue board an address leads to: the board, by the key of the plan.json beside its page,
 * or its page's file where that path makes no key of the contract's form.
 * @param {string} address  the address the data gives the board
 * @param {string} repo  the board's own repository
 * @param {boolean} live  whether the board that names it is the live one
 * @returns {Action | undefined}  undefined for an address repositoryPath gives no path for, and for one whose path
 *   makes no key and is none an openFile action takes, such as one with a '..' segment or a backslash
 */
export function boardAction(address, repo, live) {
  const path = repositoryPath(address, live);
  if (path === undefined) {
    return undefined;
  }
  const key = documentKey(repo, `${folderOf(path)}plan.json`);
  return key === undefined ? openPath(path) : openBoard({ board: key });
}

/**
 * The action that opens a board of any repository by its page: the board, by the key of the data file beside the page,
 * or the page on GitHub where that file makes no key of the contract's form.
 * @param {string} repo  the board's repository
 * @param {Readonly<{ path?: string, ref?: string }>} page  the page's path in the repository, and the branch or the
 *   commit GitHub holds it at
 * @param {string} [data]  the name of the data file beside the page, plan.json when left out
 * @returns {Action | undefined}  undefined where there is no path, and where the two make neither a key nor an address
 */
export function boardLink(repo, { path, ref }, data = "plan.json") {
  if (path === undefined) {
    return undefined;
  }
  const key = documentKey(repo, `${folderOf(path)}${data}`);
  if (key !== undefined) {
    return openBoard({ board: key });
  }
  const href = fileUrl(repo, ref, path);
  return href === undefined ? undefined : openLink({ href });
}

/**
 * The action that opens the file a relative address leads to.
 * @param {string} address
 * @param {boolean} live  whether the board that names it is the live one
 * @returns {Action | undefined}  undefined for an address that is not relative, for one repositoryPath gives no path
 *   for, and for one whose path no openFile action takes, such as one with a backslash
 */
export function fileAction(address, live) {
  const path = isRelative(address) ? repositoryPath(address, live) : undefined;
  return path === undefined ? undefined : openPath(path);
}
//endregion
