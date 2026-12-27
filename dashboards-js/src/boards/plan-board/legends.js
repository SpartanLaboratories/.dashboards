// The Legends of an issue's board: each explains the looks its display drew, and no other. They are read from the
// elements the display returned, so that the two cannot part. Every table is frozen, and every function here is pure.
import { Line } from "../../elements/elements.js";
import { Ring } from "../../elements/marks.js";
import { BLOCKED, dependencyEntries } from "../dependencies.js";
import { AS_BUILT, known, markEntries, marksOf, namesOf, stateEntry } from "../looks.js";
import { boxEntry, legendEntry, legendOf } from "../parts.js";
import { FINDINGS_WORDS, IN_PLACE, VERDICTS, reviewEntries } from "../reviews.js";
import { stateMeaning } from "./row-parts.js";
import {
  HEAD_STATES,
  OPTION_STATES,
  PLAN_STAGE_STATES,
  POINT_STATES,
  RESEARCH_STATES,
  RUN_KINDS,
  STAGE_STATES,
} from "./states.js";
import { timedWords } from "./timeline.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Hold } from "../dependencies.js" */
/** @import { Look } from "../looks.js" */
/** @import { Dependency } from "../types.js" */
/** @import { Board, Tracing } from "./types.js" */

/**
 * What the Legends of a display are made from: the elements it drew, one after another; its board; what its run waits
 * on; and what its issue does to those it holds up, where the display draws either.
 * @typedef {{
 *   readonly drawn: readonly Types.BoardElement[];
 *   readonly board: Board;
 *   readonly waitsOn: readonly Dependency[];
 *   readonly holds: readonly Hold[];
 * }} Display
 */

//region What a display drew
// The key of what draws dependencies, or the issues held up: its Legend is made from the data.
//language=RegExp
const FROM_DATA = /\/facts\/(?:depends|holds)$/u;

/**
 * The elements a display drew, each before what it holds.
 * @param {readonly Types.BoardElement[]} elements
 * @returns {readonly Types.BoardElement[]}  without those whose Legend is made from the data
 */
function drawnIn(elements) {
  return elements
    .filter(({ key }) => !FROM_DATA.test(key))
    .flatMap((element) => [element, ...drawnIn("children" in element ? (element.children ?? []) : [])]);
}

/**
 * The tone of an element.
 * @param {Types.BoardElement} element
 * @returns {Types.Tone}
 */
function toneOf(element) {
  return element.tone ?? "neutral";
}

/**
 * The tone of a mark: its element's where it has none of its own.
 * @param {Types.Mark} mark
 * @param {Types.BoardElement} element
 * @returns {Types.Tone}
 */
function markToneOf(mark, element) {
  return mark.tone ?? toneOf(element);
}

/**
 * Whether an element carries a mark of a kind in a tone.
 * @param {Types.BoardElement} element
 * @param {Types.Mark["kind"]} kind
 * @param {Types.Tone} [tone]  any when left out
 * @returns {boolean}
 */
function carries(element, kind, tone) {
  return (element.marks ?? []).some(
    (mark) => mark.kind === kind && (tone === undefined || markToneOf(mark, element) === tone),
  );
}

/** What stands between a state's word and what a Pill says after it. */
const GOES_ON = Object.freeze([" · ", " at ", " into "]);

/**
 * Whether the text of a Pill says a state's word.
 * @param {string} text
 * @param {string} word
 * @returns {boolean}
 */
function says(text, word) {
  return text === word || GOES_ON.some((part) => text.startsWith(`${word}${part}`)) || text.endsWith(` · ${word}`);
}

/**
 * Whether some elements draw a state: a Pill among them, or in what they hold, has its glyph and its tone and says its
 * word.
 * @param {readonly Types.BoardElement[]} elements
 * @param {Look} look
 * @returns {boolean}
 */
export function isDrawn(elements, look) {
  return drawnIn(elements).some((element) => shows(element, look));
}

/**
 * Whether an element is a Pill of a state.
 * @param {Types.BoardElement} element
 * @param {Look} look
 * @returns {boolean}
 */
function shows(element, { glyph, tone, word }) {
  return element.kind === "Pill" && element.glyph === glyph && toneOf(element) === tone && says(element.text, word);
}

/**
 * The texts of the elements of a kind, each once, in the order they are drawn.
 * @param {readonly Types.BoardElement[]} drawn
 * @param {"Tag" | "Chip" | "Pill"} kind
 * @returns {ReadonlySet<string>}
 */
function textsOf(drawn, kind) {
  return new Set(drawn.flatMap((element) => (element.kind === kind ? [element.text] : [])));
}
//endregion

//region Entries
/** @typedef {readonly Types.GroupElement[]} Entries */

/**
 * The entries of the states of a table that are drawn, in its order.
 * @template {string} K
 * @param {string} key  the Legend's
 * @param {Readonly<Record<K, Look>>} looks
 * @param {readonly Types.BoardElement[]} drawn
 * @param {(state: K, look: Look) => Types.GroupElement} [entryOf]  the entry of a state, its look and its meaning
 * @returns {Entries}
 */
function statesDrawn(key, looks, drawn, entryOf = (state, look) => stateEntry(`${key}/${state}`, look, look.meaning)) {
  return namesOf(looks)
    .filter((state) => drawn.some((element) => shows(element, looks[state])))
    .map((state) => entryOf(state, looks[state]));
}

/** What a Card's tone means. @type {readonly (readonly [Types.Tone, string])[]} */
const CARD_TONES = Object.freeze([
  ["accent", "a unit at work, its run read from its own board"],
  ["warning", "a run that waits on you"],
  ["serious", "a run that waits while its issue's scope is re-decided"],
  ["critical", "a run that was cancelled"],
]);

/**
 * The entries for where a run stands.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function runEntries(key, { drawn }) {
  const cards = new Set(drawn.filter(({ kind }) => kind === "Card").map(toneOf));
  return [
    ...statesDrawn(key, HEAD_STATES, drawn),
    ...(textsOf(drawn, "Chip").has("Now")
      ? [boxEntry(`${key}/now`, { tone: "accent" }, "Now, the run's latest report")]
      : []),
    ...CARD_TONES.filter(([tone]) => cards.has(tone)).map(([tone, words]) =>
      boxEntry(`${key}/card-${tone}`, { tone }, words),
    ),
  ];
}

/**
 * The entries for how far a research question is: with a Ring where a Cell carries that of its state.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function researchEntries(key, { drawn }) {
  return statesDrawn(key, RESEARCH_STATES, drawn, (state, look) => {
    const { glyph, meaning, tone, word } = look;
    const isRinged = drawn.some(
      (element) =>
        element.kind === "Cell" &&
        carries(element, "Ring", tone) &&
        drawnIn(element.children ?? []).some((held) => shows(held, look)),
    );
    const marks = isRinged ? { marks: [Ring({ tone })] } : {};
    return boxEntry(`${key}/${state}`, { tone, ...marks }, `${glyph} ${word}, ${meaning}`);
  });
}

/**
 * The entries for the stages of a step. One at work has none here: it looks as a Row in progress does, whose
 * entry stands with the states.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function stageEntries(key, { drawn }) {
  const { current: _, ...own } = STAGE_STATES;
  const late = "time not recorded";
  const isLate = [...textsOf(drawn, "Pill")].some((text) => text.endsWith(late));
  return [
    ...statesDrawn(key, own, drawn),
    ...statesDrawn(key, PLAN_STAGE_STATES, drawn),
    ...(isLate ? [legendEntry(`${key}/late`, [], `${late}: recorded late, with no time`)] : []),
  ];
}

/**
 * The entries for the options, and for those left open that a change settled.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function optionEntries(key, { drawn }) {
  const { deferred } = OPTION_STATES;
  const pills = textsOf(drawn, "Pill");
  const settled = namesOf(OPTION_STATES).filter((state) =>
    pills.has(`${deferred.word} → ${OPTION_STATES[state].word}`),
  );
  return [
    ...statesDrawn(key, OPTION_STATES, drawn),
    ...settled.map((state) => {
      const look = OPTION_STATES[state];
      return stateEntry(`${key}/settled-${state}`, look, deferred.meaning, `${deferred.word} → ${look.word}`);
    }),
  ];
}

/**
 * The entries for the kinds of the gaps and of the verdicts.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function kindEntries(key, { drawn }) {
  /** @param {string} column */
  const kindsIn = (column) => {
    const cells = drawn.filter((element) => element.kind === "Cell" && element.key.endsWith(`/${column}`));
    const held = drawnIn(cells.flatMap((cell) => ("children" in cell ? (cell.children ?? []) : [])));
    const kinds = textsOf(
      held.filter((element) => element.key.endsWith(`/${column}/kind`)),
      "Tag",
    );
    return kinds.size === 0
      ? []
      : [legendEntry(`${key}/${column}`, [], `${[...kinds].join(", ")}: the ${column}'s kind`)];
  };
  return [...kindsIn("gap"), ...kindsIn("verdict")];
}

// The words of findings that are counted: they begin with their number.
//language=RegExp
const COUNTED = /^\d/u;

/**
 * The entries for the reviews.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function reviewsDrawn(key, { drawn }) {
  const verdicts = namesOf(VERDICTS).filter((verdict) => drawn.some((element) => shows(element, VERDICTS[verdict])));
  const tags = textsOf(drawn, "Tag");
  const inPlace = namesOf(IN_PLACE).filter((how) => tags.has(IN_PLACE[how].words));
  const isCounted = drawn.some(
    (element) => element.kind === "Text" && element.key.endsWith("/findings") && COUNTED.test(element.text ?? ""),
  );
  return [
    ...reviewEntries(key, new Set(verdicts), new Set(inPlace)),
    ...(isCounted ? [legendEntry(`${key}/findings`, [], FINDINGS_WORDS)] : []),
  ];
}

// The key of a Cell of the head Row, which says what a column holds.
//language=RegExp
const HEAD_CELL = /^design\/head\//u;

/**
 * The entries for the marks of what is at work, held and up next, on a column's head too, and of a verdict being
 * written.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function workEntries(key, { board, drawn }) {
  const heads = drawn.filter((element) => HEAD_CELL.test(element.key));
  const others = drawn.filter((element) => !HEAD_CELL.test(element.key));
  /** @param {readonly Types.BoardElement[]} elements */
  const isUpNext = (elements) => textsOf(elements, "Tag").has("UP NEXT");
  const isHeld = others.some((element) => carries(element, "Ring", "accent") && !isUpNext(drawnIn([element])));
  const marks = new Set([
    others.some((element) => carries(element, "FullPulse")) ? "active" : undefined,
    isHeld ? "held" : undefined,
    isUpNext(others) ? "next" : undefined,
  ]);
  const at = `${key}/charging`;
  const still = board.standing.held ? ", held still while the run waits on you" : "";
  return [
    ...markEntries(key, marks),
    ...(heads.some((element) => carries(element, "FullPulse"))
      ? [
          boxEntry(
            `${key}/column`,
            { tone: "neutral", marks: marksOf("active") },
            "FullPulse on a column's head: that column at work, no single Row named",
          ),
        ]
      : []),
    ...(heads.some((element) => carries(element, "Ring"))
      ? [
          boxEntry(
            `${key}/column-held`,
            { tone: "neutral", marks: marksOf("held") },
            "Ring alone on a column's head: that column at work, paused while the run waits on you",
          ),
        ]
      : []),
    ...(drawn.some((element) => carries(element, "Arrow"))
      ? [
          legendEntry(
            at,
            [Line({ key: `${at}/sample`, tone: "accent", heads: "end" })],
            `an Arrow to a Verdict: that verdict being written${still}`,
          ),
        ]
      : []),
  ];
}

/**
 * The entry for a section whose number is read from its link.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function referenceEntries(key, { drawn }) {
  const isGuessed = [...textsOf(drawn, "Chip")].some((text) => text.startsWith("§") && text.endsWith("?"));
  const words = "§n?, a section number read from its link alone: the plan file was not there to tell §4.2 from §42";
  return isGuessed ? [legendEntry(`${key}/guessed`, [], words)] : [];
}
//endregion

//region Legends
/** Each Legend's heading and its entries. */
const LEGENDS = Object.freeze({
  run: { head: "The run", entries: runEntries },
  points: {
    head: "Questions and open points",
    /** @type {(key: string, display: Display) => Entries} */
    entries: (key, { drawn }) => statesDrawn(key, POINT_STATES, drawn),
  },
  research: { head: "Research", entries: researchEntries },
  stages: { head: "Stages", entries: stageEntries },
  options: { head: "Options", entries: optionEntries },
  states: {
    head: "States",
    /** @type {(key: string, display: Display) => Entries} */
    entries: (key, { board, drawn }) =>
      statesDrawn(key, AS_BUILT, drawn, (state, look) =>
        stateEntry(`${key}/${state}`, look, stateMeaning(state, board.model.rows, board.standing)),
      ),
  },
  kinds: { head: "Kinds", entries: kindEntries },
  runs: {
    head: "Units' runs",
    /** @type {(key: string, display: Display) => Entries} */
    entries: (key, { drawn }) =>
      statesDrawn(key, RUN_KINDS, drawn, (state, look) =>
        stateEntry(`${key}/${state}`, look, look.meaning, state === "run" ? "run at <step>" : look.word),
      ),
  },
  reviews: { head: "Quality Reviews", entries: reviewsDrawn },
  dependencies: {
    head: "Dependencies",
    /** @type {(key: string, display: Display) => Entries} */
    entries: (key, { board, drawn, holds, waitsOn }) => {
      const blocked = drawn.some((element) => shows(element, BLOCKED));
      return dependencyEntries(key, { waitsOn, holds: new Set(holds), blocked }, board.place.repo);
    },
  },
  marks: { head: "Marks", entries: workEntries },
  references: { head: "References", entries: referenceEntries },
});

/**
 * The Legends of a display, each where it has an entry.
 * @param {string} key  the key each one's name follows
 * @param {readonly Types.BoardElement[]} elements  what the display drew
 * @param {readonly string[]} names  the Legends the display asks for, in their order
 * @param {{
 *   readonly board: Board;
 *   readonly waitsOn: readonly Dependency[];
 *   readonly holds: readonly Hold[];
 * }} context  the board; what its run waits on, and what its issue does to those it holds up, where the display draws
 *   either
 * @returns {readonly Types.LegendElement[]}
 */
export function legendsOf(key, elements, names, context) {
  const display = { ...context, drawn: drawnIn(elements) };
  return names.flatMap((name) => {
    const legend = known(LEGENDS, name);
    if (legend === undefined) {
      return [];
    }
    const { entries, head } = LEGENDS[legend];
    return legendOf(`${key}/${name}`, head, entries(`${key}/${name}`, display)) ?? [];
  });
}

/**
 * The Legend of the Tracers.
 * @param {string} key
 * @param {readonly Tracing[]} tracings  what each Tile is traced to
 * @returns {Types.LegendElement | undefined}  undefined where no Tile has a tracer and each has a step of its own
 */
export function tracerLegend(key, tracings) {
  const drawn = tracings.filter(({ to }) => to !== undefined);
  const words =
    "a tracer: from a Tile up to the steps that made it, in the tone of their kind of work, its label their time";
  return legendOf(key, "Tracers", [
    drawn.length === 0 ? undefined : legendEntry(`${key}/drawn`, [Line({ key: `${key}/drawn/sample` })], words),
    drawn.some((tracing) => timedWords(tracing) === "—")
      ? legendEntry(`${key}/untimed`, [], 'a tracer that says "—": its steps have no time recorded')
      : undefined,
    tracings.some(({ steps }) => steps.length === 0)
      ? legendEntry(`${key}/none`, [], "no tracer: a Tile with no step of its own")
      : undefined,
  ]);
}
//endregion
