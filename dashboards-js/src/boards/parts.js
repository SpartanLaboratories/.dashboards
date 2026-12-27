// The elements every display of a board repeats: an issue's Chip, a line of an issue and its title, a labelled fact, a
// Cell, a moment, a sentence with code and references, a Legend with its entries and their samples, and the lines of
// the footer. A function that makes elements gives them in the writer's form, frozen, or undefined where there is
// nothing to say. Every function here is pure, and takes values a reader has checked: what a key is made of holds no
// white space, and free text stands in a key as keyPart writes it.
import { openFile, openLink } from "../elements/actions.js";
import { Box, Cell, Chip, CodeLabel, Group, Label, Legend, Text } from "../elements/elements.js";
import { wrap } from "../elements/placements.js";
import { issueIdentity, issueLabel, issueUrl, pullUrl } from "./links.js";
import { piecesOf } from "./prose.js";

/** @import * as Types from "../elements/types.js" */

/**
 * Where issues stand on a board: prefix, the string the keys of its Rows begin with; repo, the repository whose issues
 * are written with their number alone; and boardOf, which gives the action that opens an issue's board, or undefined
 * for an issue that has none to open. An empty repo stands for a display of several repositories: every issue is
 * written with its repository there, and none is given without one.
 * @typedef {{
 *   readonly prefix: string;
 *   readonly repo: string;
 *   readonly boardOf: (number: number, repo?: string) => Types.Action | undefined;
 * }} Place
 */
/**
 * An issue as a line names it: its number, its repository where that is another than the place's, and its title.
 * @typedef {{ readonly number: number; readonly repo?: string | undefined; readonly title?: string | undefined }} Issue
 */

//region Lines
/**
 * A list without its undefined entries.
 * @template T
 * @param {readonly (T | undefined)[]} entries
 * @returns {readonly T[]}
 */
export function kept(entries) {
  return entries.filter((entry) => entry !== undefined);
}

/**
 * The elements of a line, side by side and wrapping.
 * @param {string} key
 * @param {readonly (Types.BoardElement | undefined)[]} children  undefined ones are left out
 * @param {{ readonly subject?: string }} [options]  the selection key the line stands for
 * @returns {Types.GroupElement | undefined}  undefined where nothing is left
 */
export function lineOf(key, children, options = {}) {
  const held = kept(children);
  return held.length === 0 ? undefined : Group({ key, ...options, place: wrap(), children: held });
}

/**
 * A title as a board shows it: the issue's own words, their backticks taken out.
 * @param {string | undefined} title
 * @returns {string | undefined}  undefined for no title, and for one that holds nothing else
 */
export function titleWords(title) {
  const words = title?.replaceAll("`", "");
  return words === undefined || words.trim() === "" ? undefined : words;
}

// What an element's key does not hold as it is written: a character of white space, '/', '#' or '%'.
//language=RegExp
const NO_KEY_CHARACTER = /[\s/#%]/gu;

/**
 * Free text as an element's key holds it, two texts that differ as two keys that differ.
 * @param {string} text
 * @returns {string}  each character of white space and each '/', '#' and '%' as '%' and the four upper-case hexadecimal
 *   digits of its UTF-16 code unit, and any other character as it is
 */
export function keyPart(text) {
  return text.replace(
    NO_KEY_CHARACTER,
    (character) => `%${character.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`,
  );
}

/**
 * An issue's Chip, its label as its text. Alone, it opens the issue's board where the place has one, else its GitHub
 * issue; beside a title, which opens the board, it opens GitHub.
 * @param {string} key
 * @param {number} number
 * @param {string | undefined} repo  its repository; undefined for the place's
 * @param {Place} place
 * @param {{
 *   readonly lone?: boolean;
 *   readonly subject?: string;
 *   readonly tone?: Types.Tone;
 *   readonly state?: Types.State;
 *   readonly marks?: readonly Types.Mark[];
 * }} [options]  lone, whether it stands without a title, true when left out; and what else the Chip carries
 * @returns {Types.ChipElement}
 */
export function issueChip(key, number, repo, place, options = {}) {
  const { lone = true, ...carried } = options;
  const board = lone ? place.boardOf(number, repo) : undefined;
  const action = board ?? openLink({ href: issueUrl(repo ?? place.repo, number) });
  return Chip({ key, ...carried, action, text: issueLabel(number, repo, place.repo) });
}

/**
 * The line of an issue: its Chip and its title, which opens its board where the place has one; the Chip alone where
 * the issue has no title.
 * @param {string} key  the line's; the Chip's and the title's stand below it, number and title
 * @param {Issue} issue
 * @param {Place} place
 * @param {{
 *   readonly role?: Types.TextRole;
 *   readonly subject?: string;
 *   readonly before?: readonly (Types.BoardElement | undefined)[];
 *   readonly after?: readonly (Types.BoardElement | undefined)[];
 * }} [options]  the title's role, the selection key the line stands for, and what stands before and after the two
 * @returns {Types.GroupElement}
 */
export function titleLine(key, issue, place, options = {}) {
  const { role, subject, before = [], after = [] } = options;
  const { number, repo } = issue;
  const title = titleWords(issue.title);
  const action = place.boardOf(number, repo);
  const children = [
    ...before,
    issueChip(`${key}/number`, number, repo, place, { lone: title === undefined }),
    title === undefined
      ? undefined
      : Text({
          key: `${key}/title`,
          ...(action === undefined ? {} : { action }),
          text: title,
          ...(role === undefined ? {} : { role }),
        }),
    ...after,
  ];
  return Group({ key, ...(subject === undefined ? {} : { subject }), place: wrap(), children: kept(children) });
}

/**
 * The Chips of issues that stand alone, each below a key.
 * @param {string} key  the key each Chip's identity follows
 * @param {readonly Issue[]} issues
 * @param {Place} place
 * @returns {readonly Types.ChipElement[]}
 */
export function chipsOf(key, issues, place) {
  return issues.map(({ number, repo }) =>
    issueChip(`${key}/${issueIdentity(number, repo, place.repo)}`, number, repo, place),
  );
}

/**
 * A caption.
 * @param {string} key
 * @param {string | undefined} text
 * @returns {Types.TextElement | undefined}  undefined for no text
 */
export function captionOf(key, text) {
  return text === undefined ? undefined : Text({ key, text, role: "caption" });
}

/**
 * A fact with its label.
 * @param {string} key  the fact's; its label's stands below it, label
 * @param {string} label
 * @param {readonly (Types.BoardElement | undefined)[]} texts  undefined ones are left out
 * @returns {Types.GroupElement | undefined}  undefined where no text is left
 */
export function factGroup(key, label, texts) {
  const held = kept(texts);
  return held.length === 0 ? undefined : lineOf(key, [Label({ key: `${key}/label`, text: label }), ...held]);
}

/**
 * Words before an issue's Chip, as one line.
 * @param {string} key
 * @param {string} words
 * @param {number | undefined} number  an issue of the place's repository
 * @param {Place} place
 * @returns {Types.GroupElement | undefined}  undefined for no issue
 */
export function referenceLine(key, words, number, place) {
  return number === undefined
    ? undefined
    : lineOf(key, [Text({ key: `${key}/words`, text: words }), issueChip(`${key}/number`, number, undefined, place)]);
}

/**
 * A Label and what stands under it, one below another.
 * @param {string} key
 * @param {string} words  the Label's
 * @param {readonly (Types.BoardElement | undefined)[]} children  undefined ones are left out
 * @returns {Types.GroupElement | undefined}  undefined where nothing stands under the Label
 */
export function headed(key, words, children) {
  const held = kept(children);
  return held.length === 0
    ? undefined
    : Group({ key, children: [Label({ key: `${key}/label`, text: words }), ...held] });
}

/**
 * A Cell that names its column and holds its content.
 * @param {string} key
 * @param {string} column
 * @param {readonly (Types.BoardElement | undefined)[]} children  undefined ones are left out
 * @returns {Types.CellElement | undefined}  undefined where nothing is left, so that a Row leaves the Cell out
 */
export function cellOf(key, column, children) {
  const held = kept(children);
  return held.length === 0 ? undefined : Cell({ key, text: column, children: held });
}

/**
 * A moment as a Text: a stamp as a time, which a renderer shows in its reader's zone, and anything else as written.
 * @param {string} key
 * @param {{ readonly written: string; readonly stamp?: string }} moment
 * @param {Types.TextRole} [role]
 * @returns {Types.TextElement}
 */
export function momentText(key, moment, role) {
  const shown = moment.stamp === undefined ? { text: moment.written } : { time: moment.stamp };
  return Text({ key, ...shown, ...(role === undefined ? {} : { role }) });
}

/**
 * A sentence that holds code and references, as one line of its pieces, each numbered from 1 under the sentence's key.
 * @param {string} key
 * @param {string | undefined} text
 * @param {Place} place  the repository its references without one are of
 * @param {Types.TextRole} [role]  of its words
 * @returns {Types.GroupElement | undefined}  undefined for no sentence, and for one with no piece
 */
export function proseGroup(key, text, place, role) {
  const pieces = piecesOf(text ?? "").map((piece, index) => {
    const at = `${key}/${index + 1}`;
    switch (piece.kind) {
      case "text":
        return Text({ key: at, text: piece.text, ...(role === undefined ? {} : { role }) });
      case "code":
        return CodeLabel({ key: at, text: piece.text });
      case "pull":
        return Chip({
          key: at,
          action: openLink({ href: pullUrl(place.repo, piece.number) }),
          text: `PR #${piece.number}`,
        });
      case "issue":
        return issueChip(at, piece.number, piece.repo, place);
    }
  });
  return lineOf(key, pieces);
}
//endregion

//region Legends
/**
 * The sample of a Legend's entry: a Box in the tone and the state its display drew.
 * @param {string} key
 * @param {Types.Tone} tone
 * @param {{
 *   readonly state?: Types.State;
 *   readonly marks?: readonly Types.Mark[];
 *   readonly corners?: Types.Corners;
 * }} [options]
 * @returns {Types.BoxElement}
 */
export function sampleBox(key, tone, options = {}) {
  return Box({ key, tone, ...options });
}

/**
 * An entry of a Legend: its samples, then its words.
 * @param {string} key  the entry's; its words' stands below it, words
 * @param {readonly Types.BoardElement[]} samples  none where the entry explains words alone
 * @param {string} words
 * @returns {Types.GroupElement}
 */
export function legendEntry(key, samples, words) {
  return Group({
    key,
    place: wrap(),
    children: [...samples, Text({ key: `${key}/words`, text: words, role: "label" })],
  });
}

/**
 * An entry of a Legend whose one sample is a Box.
 * @param {string} key  the entry's; its sample's stands below it, sample
 * @param {{ readonly tone: Types.Tone; readonly planned?: boolean; readonly marks?: readonly Types.Mark[] }} look
 * @param {string} words
 * @returns {Types.GroupElement}
 */
export function boxEntry(key, look, words) {
  const sample = sampleBox(`${key}/sample`, look.tone, {
    ...(look.planned === true ? { state: "planned" } : {}),
    ...(look.marks === undefined ? {} : { marks: look.marks }),
  });
  return legendEntry(key, [sample], words);
}

/**
 * A Legend.
 * @param {string} key
 * @param {string | undefined} head  its heading
 * @param {readonly (Types.GroupElement | undefined)[]} entries  undefined ones are left out
 * @returns {Types.LegendElement | undefined}  undefined where no entry is left
 */
export function legendOf(key, head, entries) {
  const held = kept(entries);
  return held.length === 0 ? undefined : Legend({ key, ...(head === undefined ? {} : { text: head }), children: held });
}
//endregion

//region The footer
/**
 * The lines a board ends with: the data file it is made from, and what is right where the two differ.
 * @param {string} path  the file's path in the board's own repository
 * @returns {readonly Types.BoardElement[]}
 */
export function footerLines(path) {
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
//endregion
