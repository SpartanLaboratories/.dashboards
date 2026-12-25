// A sentence of the data that holds code and references, taken apart: code stands between backticks, and in the rest
// #47, <owner>/<name>#5 and PR #52 are references. The text is read in one pass, whatever it holds. The module is pure.

/**
 * A piece of a sentence: a run of its text, a piece of code, or a reference to a pull request of the board's own
 * repository or to an issue, of the repository it names, or of the board's own where it names none.
 * @typedef {{ readonly kind: "text" | "code"; readonly text: string }
 *   | { readonly kind: "pull"; readonly number: number }
 *   | { readonly kind: "issue"; readonly repo?: string; readonly number: number }} Piece
 */

// A character a reference may follow: white space, or one of ( ; , < > & and a quotation mark.
//language=RegExp
const BEFORE_REFERENCE = /[\s(;,<>&"]/u;
// A digit.
//language=RegExp
const DIGIT = /[0-9]/u;
// A character that may stand in a word: an ASCII letter, a digit or '_'.
//language=RegExp
const WORD = /[A-Za-z0-9_]/u;
// A character of <owner>/<name>: a word's, '.', '-', and the '/' between the two.
//language=RegExp
const REPOSITORY = /[A-Za-z0-9_./-]/u;
const PULL = "PR ";

/**
 * Where a reference ends in the text before its '#' begins: the start of PR, of the repository's name or of the '#'
 * itself.
 * @param {string} text
 * @param {number} hash  the place of the '#'
 * @param {number} from  the first place the reference may begin at
 * @returns {{ readonly start: number; readonly pull: boolean; readonly repo?: string } | undefined}  undefined where
 *   no reference stands
 */
function headOf(text, hash, from) {
  /** @param {number} at */
  const mayBegin = (at) => at === 0 || BEFORE_REFERENCE.test(text.charAt(at - 1));
  const pull = hash - PULL.length;
  if (pull >= from && text.startsWith(PULL, pull) && mayBegin(pull)) {
    return { start: pull, pull: true };
  }
  if (mayBegin(hash)) {
    return { start: hash, pull: false };
  }
  let start = hash;
  while (start > from && REPOSITORY.test(text.charAt(start - 1))) {
    start -= 1;
  }
  const repo = text.slice(start, hash);
  const [owner, name, ...more] = repo.split("/");
  return mayBegin(start) && owner !== "" && name !== undefined && name !== "" && more.length === 0
    ? { start, pull: false, repo }
    : undefined;
}

/**
 * Adds the pieces of a stretch of text that holds no code.
 * @param {string} text
 * @param {Piece[]} pieces  the list the pieces are added to
 * @returns {void}
 */
function addText(text, pieces) {
  let done = 0;
  /** @param {number} end */
  const addUpTo = (end) => {
    const words = text.slice(done, end).trim();
    if (words !== "") {
      pieces.push(Object.freeze({ kind: "text", text: words }));
    }
  };
  for (let hash = text.indexOf("#"); hash !== -1; hash = text.indexOf("#", hash + 1)) {
    let end = hash + 1;
    while (DIGIT.test(text.charAt(end))) {
      end += 1;
    }
    const number = Number(text.slice(hash + 1, end));
    if (end === hash + 1 || WORD.test(text.charAt(end)) || !Number.isSafeInteger(number)) {
      continue;
    }
    const head = headOf(text, hash, done);
    if (head === undefined) {
      continue;
    }
    addUpTo(head.start);
    if (head.pull) {
      pieces.push(Object.freeze({ kind: "pull", number }));
    } else {
      pieces.push(Object.freeze({ kind: "issue", ...(head.repo === undefined ? {} : { repo: head.repo }), number }));
    }
    done = end;
  }
  addUpTo(text.length);
}

/**
 * The pieces of a sentence, in order: every second stretch between its backticks is code, and in the others each
 * reference is a piece of its own. A reference begins its stretch or follows white space or one of ( ; , < > & and a
 * quotation mark, and no ASCII letter, digit or '_' follows its number.
 * @param {string} text
 * @returns {readonly Piece[]}  frozen; a text has no white space at its two ends, and an empty text or piece of code
 *   is left out
 */
export function piecesOf(text) {
  /** @type {Piece[]} */
  const pieces = [];
  text.split("`").forEach((stretch, index) => {
    if (index % 2 === 0) {
      addText(stretch, pieces);
    } else if (stretch !== "") {
      pieces.push(Object.freeze({ kind: "code", text: stretch }));
    }
  });
  return Object.freeze(pieces);
}
