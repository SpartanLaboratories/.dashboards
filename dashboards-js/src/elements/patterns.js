// The patterns board-elements/1 holds, as the package's own copies: each source is the schema's string, and each
// expression is compiled with the u flag, as a JSON Schema validator compiles a pattern, so that the package accepts
// and refuses what the schema does. A pattern is an ECMA-262 regular expression: $ is the end of the input, and \s and
// \S are ECMA-262's white space and the rest. Every value is frozen and shared; no expression is global, so a test of
// one keeps no state between calls. The gating tests hold each source equal to the schema's.

/**
 * The sources of the schema's patterns, by the name of the place that holds each: the key of an element, a selection
 * key, the key of a data document, a time, an openLink action's href and an openFile action's path.
 * @type {Readonly<{
 *   elementKey: string;
 *   selectionKey: string;
 *   documentKey: string;
 *   stamp: string;
 *   href: string;
 *   path: string;
 * }>}
 */
export const PATTERN_SOURCES = Object.freeze({
  // One character or more, none of them white space.
  //language=RegExp
  elementKey: "^\\S+$",
  // A character other than white space, anywhere.
  //language=RegExp
  selectionKey: "\\S",
  // The owner, the repository and the path, each segment of ASCII lower-case letters, digits, '.', '_' and '-' that
  // neither begins with '.', '_' or '-' nor ends with '.' and has no part before its first dot that Windows reserves; a
  // '!' before a repository's name that begins with '.', '_' or '-' or is such a reserved name; ending in .json.
  documentKey:
    //language=RegExp
    "^(?!(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[./])[a-z0-9](?:[a-z0-9._-]*[a-z0-9_-])?/" +
    //language=RegExp
    "(?:(?!(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[./])[a-z0-9](?:[a-z0-9._-]*[a-z0-9_-])?" +
    //language=RegExp
    "|!(?=[._-]|(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[./])[a-z0-9._-]*[a-z0-9_-])" +
    //language=RegExp
    "(?:/(?!(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[./])[a-z0-9](?:[a-z0-9._-]*[a-z0-9_-])?)*" +
    //language=RegExp
    "/(?!(?:con|prn|aux|nul|com[1-9]|lpt[1-9])\\.)[a-z0-9][a-z0-9._-]*\\.json$",
  // A whole-second UTC stamp that names an instant, in three parts. The date is either a day any year has, by month
  // length: the 1st to the 28th of every month, the 29th and the 30th of every month but February, and the 31st of the
  // seven months that have one; or 29 February of a leap year, in a branch of its own: a year whose last two digits are
  // a multiple of 4 other than 00, or a century whose first two digits are a multiple of 4 (0000, 0400, ..., 2000). The
  // clock is the hour 00 to 23 and the minute and the second 00 to 59. Then the capital Z, and the end of the input.
  stamp:
    //language=RegExp
    "^(?:[0-9]{4}-(?:(?:0[1-9]|1[0-2])-(?:0[1-9]|1[0-9]|2[0-8])|(?:0[13-9]|1[0-2])-(?:29|30)|(?:0[13578]|1[02])-31)" +
    //language=RegExp
    "|(?:[0-9]{2}(?:0[48]|[2468][048]|[13579][26])|(?:[02468][048]|[13579][26])00)-02-29)" +
    //language=RegExp
    "T(?:[01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]Z$",
  // An absolute https: or http: address: the scheme, '//', and one character or more, none of them white space.
  //language=RegExp
  href: "^https?://\\S+$",
  // A file's path in its repository: no segment '.' or '..' anywhere (the look-ahead), then segments of one character
  // or more, none of them '/' or a backslash, with one '/' between each two.
  //language=RegExp
  path: "^(?!(?:[^/]*/)*\\.{1,2}(?:/|$))[^/\\\\]+(?:/[^/\\\\]+)*$",
});

/**
 * The schema's patterns, compiled with the u flag and without the g flag, by the same names as their sources.
 * @type {Readonly<{
 *   elementKey: RegExp;
 *   selectionKey: RegExp;
 *   documentKey: RegExp;
 *   stamp: RegExp;
 *   href: RegExp;
 *   path: RegExp;
 * }>}
 */
export const PATTERNS = Object.freeze({
  elementKey: new RegExp(PATTERN_SOURCES.elementKey, "u"),
  selectionKey: new RegExp(PATTERN_SOURCES.selectionKey, "u"),
  documentKey: new RegExp(PATTERN_SOURCES.documentKey, "u"),
  stamp: new RegExp(PATTERN_SOURCES.stamp, "u"),
  href: new RegExp(PATTERN_SOURCES.href, "u"),
  path: new RegExp(PATTERN_SOURCES.path, "u"),
});

/**
 * Whether a string matches one of the schema's patterns.
 * @param {keyof typeof PATTERNS} name  the pattern's name
 * @param {string} value
 * @returns {boolean}  true where the pattern takes the string; false where it does not, or where the engine throws a
 *   RangeError testing it
 * @throws {Error} whatever the engine throws other than a RangeError.
 */
export function matches(name, value) {
  try {
    return PATTERNS[name].test(value);
  } catch (error) {
    // A string so long that the engine runs out of stack throws a RangeError. It is read as not matching, so that a
    // reader reports it as a pattern problem and a constructor refuses the field, as for any other string the pattern
    // does not take.
    if (error instanceof RangeError) {
      return false;
    }
    throw error;
  }
}

/**
 * The most characters a data document's key holds, as the schema's maxLength counts them: by code point.
 * @type {number}
 */
export const DOCUMENT_KEY_MAX_LENGTH = 160;
