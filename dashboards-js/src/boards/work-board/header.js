// The header of a repository work board: what the board is, when it was made and from what, and its six Tiles, each a
// count of its Rows, two of them with a bar of what the count is made of. Every function here is pure.
import { ShareBar, Text, Tile } from "../../elements/elements.js";
import { boxEntry, captionOf, chipsOf, factGroup, kept, legendOf, lineOf, momentText } from "../parts.js";
import { counted, joined } from "../words.js";
import { asIssue } from "./row.js";
import { ROW_STATES, rowStatus, shownState } from "./states.js";

/** @import { BoardElement, Tone } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { WorkBoard } from "./types.js" */
/** @import { RowState } from "./states.js" */

//region Facts
/**
 * When the board was made and from what, the live view it is, and how recent the tracker's part of it is.
 * @param {WorkBoard} args  the board's model, which gives generated, asOf, tree and live
 * @returns {readonly (BoardElement | undefined)[]}
 */
function factsOf({ generated, asOf, tree, live }) {
  const key = "header/facts";
  const from = tree?.sha === undefined ? undefined : ["from", tree.ref, tree.sha].filter((part) => part !== undefined);
  const each = "each issue's freshest board";
  const { worktrees } = live ?? {};
  const seen = worktrees === undefined ? each : `from ${counted(worktrees, "worktree")}, ${each}`;
  return [
    factGroup(`${key}/generated`, "generated", [
      generated === undefined ? undefined : momentText(`${key}/generated/at`, generated),
      from === undefined ? undefined : Text({ key: `${key}/generated/from`, text: from.join(" ") }),
    ]),
    live === undefined
      ? undefined
      : factGroup(`${key}/live`, "live view", [Text({ key: `${key}/live/from`, text: seen })]),
    asOf === undefined
      ? undefined
      : factGroup(`${key}/tracker`, "tracker as of", [momentText(`${key}/tracker/at`, asOf)]),
  ];
}
//endregion

//region Tiles
/**
 * How a Tile's bar shows the Rows of a state, in the order the bar has them; landed, whether the Tile Landed's bar has
 * them too.
 * @typedef {{
 *   readonly status: RowState;
 *   readonly word: string;
 *   readonly tone: Tone;
 *   readonly planned?: true;
 *   readonly landed?: true;
 * }} Share
 */
/** @type {readonly Share[]} */
const SHARES = Object.freeze([
  { status: "landed", word: "landed", tone: "good", landed: true },
  { status: "merged", word: "merged · awaiting close", tone: "good", landed: true },
  { status: "complete", word: "complete · not merged", tone: "good", landed: true },
  { status: "building", word: "building", tone: "accent" },
  { status: "planning", word: "planning", tone: "accent" },
  { status: "in-progress", word: "in progress, no board", tone: "accent" },
  { status: "halted", word: "waiting on you", tone: "warning" },
  { status: "escalated", word: "escalated", tone: "serious" },
  { status: "next", word: "next · not started", tone: "neutral", planned: true },
  { status: "not-started", word: "not started", tone: "neutral", planned: true },
  { status: "no-board", word: "no board", tone: "neutral", planned: true },
  { status: "abandoned", word: "cancelled", tone: "critical" },
  { status: "not-planned", word: "closed · not planned", tone: "neutral", landed: true },
  { status: "duplicate", word: "closed · duplicate", tone: "neutral", landed: true },
  { status: "closed", word: "closed, no merge of its own", tone: "neutral", landed: true },
]);

/**
 * A Tile: its name, its count and its caption, and what else it holds.
 * @param {string} name  its name in its key
 * @param {string} text  its name
 * @param {number} count
 * @param {string | BoardElement} note  its caption
 * @param {readonly (BoardElement | undefined)[]} [more]  undefined ones are left out
 * @returns {BoardElement}
 */
function tileOf(name, text, count, note, more = []) {
  const key = `tile/${name}`;
  const caption = typeof note === "string" ? captionOf(`${key}/note`, note) : note;
  return Tile({ key, text, figure: String(count), children: kept([caption, ...more]) });
}

/**
 * The six Tiles.
 * @param {WorkBoard} args  the board's model, which gives rows and roadmap
 * @param {Place} place
 * @returns {readonly BoardElement[]}
 */
function tilesOf({ rows, roadmap }, place) {
  /** @type {Map<RowState, number>} */
  const counts = new Map();
  for (const row of rows) {
    const state = shownState(row);
    counts.set(state, (counts.get(state) ?? 0) + 1);
  }
  /** @param {RowState} state */
  const count = (state) => counts.get(state) ?? 0;
  /** @param {RowState} state @param {string} words */
  const clause = (state, words) => (count(state) > 0 ? `${count(state)} ${words}` : undefined);
  /** @param {string} name @param {readonly Share[]} shares */
  const barOf = (name, shares) => {
    const drawn = shares.filter(({ status }) => count(status) > 0);
    const parts = drawn.map(({ status, word, tone }) => ({
      key: `tile/${name}/bar/${status}`,
      value: count(status),
      text: `${ROW_STATES[status].glyph} ${word}`,
      tone,
    }));
    const entries = drawn.map(({ status, word, tone, planned }) => {
      const look = { tone, planned: planned === true };
      return boxEntry(`tile/${name}/legend/${status}`, look, `${ROW_STATES[status].glyph} ${word}`);
    });
    return drawn.length === 0
      ? []
      : [ShareBar({ key: `tile/${name}/bar`, parts }), legendOf(`tile/${name}/legend`, undefined, entries)];
  };

  const next = rows.filter((row) => rowStatus(row) === "next");
  const waiting = rows.filter((row) => ["not-started", "no-board"].includes(rowStatus(row)));
  // Of the issues not started, one with a tracker entry or no board is from the tracker, and any other a tracking
  // issue's unit.
  const others = waiting.filter((row) => row.tracker !== undefined || rowStatus(row) === "no-board").length;
  const units = waiting.length - others;
  const landed = joined([
    clause("complete", "more complete, not merged"),
    clause("merged", "merged, awaiting close"),
    clause("not-planned", "closed as not planned, not counted"),
    clause("duplicate", "closed as duplicates, not counted"),
    clause("closed", `closed with no merge of ${count("closed") === 1 ? "its" : "their"} own, not counted`),
  ]);
  const notStarted = joined([
    units > 0 ? `${counted(units, "unit")} of a tracking issue` : undefined,
    others > 0 ? `${counted(others, "other issue")}, from the tracker` : undefined,
  ]);
  const nextNote = "tile/next/note";
  const upNext = lineOf(nextNote, [
    ...chipsOf(nextNote, next.map(asIssue), place),
    captionOf(`${nextNote}/words`, "not started"),
  ]);
  const landedShares = SHARES.filter((share) => share.landed === true);
  return [
    tileOf("runs", "Runs", rows.length, counted(roadmap.length, "tracking issue"), barOf("runs", SHARES)),
    tileOf("active", "Active now", rows.filter(({ active }) => active).length, "in a FullPulse below"),
    tileOf("waiting", "Waiting on you", count("halted"), "halted runs"),
    tileOf("landed", "Landed", count("landed"), landed || "merged", barOf("landed", landedShares)),
    tileOf("next", "Up next", next.length, (next.length > 0 ? upNext : undefined) ?? "no unit named next"),
    tileOf("not-started", "Not started", count("not-started") + count("no-board"), notStarted || "none"),
  ];
}
//endregion

/**
 * The header of a board.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {readonly BoardElement[]}  what the board is, its facts, and its Tiles
 */
export function headerOf(model, place) {
  const does = "where each is, what it depends on, what it blocks or enables";
  return kept([
    Text({ key: "header/function", text: `Every planning and development run in ${model.repo}: ${does}.` }),
    lineOf("header/facts", factsOf(model)),
    lineOf("header/tiles", tilesOf(model, place)),
  ]);
}
