// What a board calls an issue, and where its links lead: an issue's identity, its label, its selection key and its
// address on GitHub; a pull request's address; and the action that opens the board or the file an address of the data
// leads to. An address is resolved to a path of the board's own repository, and one that leads nowhere in it opens
// nothing. Every function here is pure, and none throws for a string.
import { openBoard, openFile } from "../elements/actions.js";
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
 * @returns {string | undefined}  in lower case, without its colon; undefined for an address with none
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
 *   file: URL with no /docs/plans/ or with a '%' after it, and one that leads out of the repository
 */
export function repositoryPath(address, live) {
  let path;
  if (schemeOf(address) === "file") {
    const at = address.lastIndexOf(`/${PLANS}`);
    path = at === -1 ? undefined : address.slice(at + 1);
    if (path === undefined || path.includes("%")) {
      return undefined;
    }
  } else if (isRelative(address)) {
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
  const key = `${keyPrefix(repo)}/${path.slice(0, path.lastIndexOf("/") + 1)}plan.json`;
  // A key that matches is ASCII, so its length is its count of characters.
  if (key.length <= DOCUMENT_KEY_MAX_LENGTH && matches("documentKey", key)) {
    return openBoard({ board: key });
  }
  return openPath(path);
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
