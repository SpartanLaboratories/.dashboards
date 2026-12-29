// The Legends of an issue's board: each explains the looks its display drew, and no other. They are read from the
// elements the display returned, so that the two cannot part. Every table is frozen, and every function here is pure.
import { Box, Line } from "../../elements/elements.js";
import { Ring } from "../../elements/marks.js";
import { BLOCKED, dependencyEntries } from "../dependencies.js";
import { AS_BUILT, known, markEntries, marksOf, namesOf, stateEntry } from "../looks.js";
import { boxEntry, legendEntry, legendOf } from "../parts.js";
import { FINDINGS_WORDS, IN_PLACE, VERDICTS, reviewEntries } from "../reviews.js";
import { systemEntries } from "../systems.js";
import { TEST_SETS } from "./classes.js";
import { stateMeaning } from "./row-parts.js";
import {
  API_CHANGES,
  COMPATIBILITIES,
  DUMP_CHECKS,
  EFFECTS,
  HEAD_STATES,
  NEEDS,
  OPTION_STATES,
  PLAN_STAGE_STATES,
  POINT_STATES,
  RECONCILIATIONS,
  RESEARCH_STATES,
  RUN_KINDS,
  STAGE_ENDS,
  STAGE_STATES,
  TEST_RESULTS,
} from "./states.js";
import { timedWords } from "./timeline.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Hold } from "../dependencies.js" */
/** @import { Look } from "../looks.js" */
/** @import { Dependency } from "../types.js" */
/** @import { Board, Tracing } from "./types.js" */

/**
 * What a display hands for its Legends beside what it drew: its board; what its run waits on, and what its issue does
 * to those it holds up, where the display draws either; systems, the slugs of the systems it drew in their colours,
 * undefined for what has none; none, its words for what has no system's colour; apart, whether it drew a change of the
 * consequences that is of no single system; and display, its name, where a Legend words a look for it alone.
 * @typedef {{
 *   readonly board: Board;
 *   readonly waitsOn: readonly Dependency[];
 *   readonly holds: readonly Hold[];
 *   readonly systems?: readonly (string | undefined)[];
 *   readonly none?: string;
 *   readonly apart?: boolean;
 *   readonly display?: string;
 * }} Context
 */
/**
 * What the Legends of a display are made from: the elements it drew, one after another, and what it handed.
 * @typedef {Context & { readonly drawn: readonly Types.BoardElement[] }} Display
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
    .flatMap((element) => [element, ...drawnIn(heldBy(element))]);
}

/**
 * What an element holds: its children, and both sides of a Switch, so that a look on one side is read though a
 * renderer shows the other.
 * @param {Types.BoardElement} element
 * @returns {readonly Types.BoardElement[]}
 */
function heldBy(element) {
  if (element.kind === "Switch") {
    return [...(element.offChildren ?? []), ...(element.onChildren ?? [])];
  }
  return "children" in element ? (element.children ?? []) : [];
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

// A count that stands before a state's word: a number and a space.
//language=RegExp
const COUNT_BEFORE = /^\d+ /u;

/**
 * Whether the text of a Pill says a state's word: alone, before what goes on after it, last, or behind a count.
 * @param {string} text
 * @param {string} word
 * @returns {boolean}
 */
function says(text, word) {
  const own = text.replace(COUNT_BEFORE, "");
  return own === word || GOES_ON.some((part) => own.startsWith(`${word}${part}`)) || text.endsWith(` · ${word}`);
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
/** @typedef {readonly Types.GroupElement[]} Entries  the entries of a Legend */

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

// The key of the Pill of a Row's own state among the Rows by stage, which is no stage's.
//language=RegExp
const ROW_END = /\/end\/state$/u;

/**
 * The entries for the stages of a step, and for a stage its run did not finish. One at work has none here: it looks
 * as a Row in progress does, whose entry stands with the states. Among the Rows by stage it has one, in that
 * display's own words, as a finished one has; a Row's own state is no stage's there.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function stageEntries(key, { board, display, drawn }) {
  const { current: _, ...own } = STAGE_STATES;
  const late = "time not recorded";
  const isLate = [...textsOf(drawn, "Pill")].some((text) => text.endsWith(late));
  const lateEntry = isLate ? [legendEntry(`${key}/late`, [], `${late}: recorded late, with no time`)] : [];
  if (display === "how-built") {
    const stages = drawn.filter((element) => !ROW_END.test(element.key));
    /** @type {Readonly<Record<string, string>>} */
    const meanings = {
      done: "a work stage finished (a check with no result recorded reads so too)",
      current: board.standing.held ? "the stage at work, paused while the run waits on you" : "the stage at work now",
    };
    return [
      ...statesDrawn(key, STAGE_STATES, stages, (state, look) =>
        stateEntry(`${key}/${state}`, look, meanings[state] ?? look.meaning),
      ),
      ...statesDrawn(key, STAGE_ENDS, stages),
      ...lateEntry,
    ];
  }
  return [
    ...statesDrawn(key, own, drawn),
    ...statesDrawn(key, PLAN_STAGE_STATES, drawn),
    ...statesDrawn(key, STAGE_ENDS, drawn),
    ...lateEntry,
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
 * written. Among the Rows by stage the entries are other ones, of a stage's column by the Cells that carry its mark.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function workEntries(key, { board, display, drawn }) {
  if (display === "how-built") {
    // The mark of a stage's column, by the Cells that carry it.
    /** @param {Types.Mark["kind"]} kind */
    const isOn = (kind) => drawn.some((element) => element.kind === "Cell" && carries(element, kind));
    /** @param {"active" | "held"} mark @param {string} words */
    const entry = (mark, words) => boxEntry(`${key}/${mark}`, { tone: "neutral", marks: marksOf(mark) }, words);
    return [
      ...(isOn("FullPulse") ? [entry("active", "a stage's column in a FullPulse: its stage at work now")] : []),
      ...(isOn("Ring")
        ? [entry("held", "a stage's column, the Ring alone: its stage at work, paused while the run waits on you")]
        : []),
    ];
  }
  const heads = drawn.filter((element) => HEAD_CELL.test(element.key));
  const others = drawn.filter((element) => !HEAD_CELL.test(element.key));
  /** @param {readonly Types.BoardElement[]} elements */
  const isUpNext = (elements) => textsOf(elements, "Tag").has("UP NEXT");
  // The Ring of the unit up next stands where the Tag is in the element that carries it, and in none within it that
  // carries a Ring of its own: so the Ring round all the Rows is not read by the unit in it.
  /** @param {Types.BoardElement} element @returns {readonly Types.BoardElement[]} */
  const ownOf = (element) => [
    element,
    ...drawnIn(heldBy(element).filter((held) => !carries(held, "Ring", "accent"))).flatMap((held) =>
      carries(held, "Ring", "accent") ? [] : [held],
    ),
  ];
  const isHeld = others.some((element) => carries(element, "Ring", "accent") && !isUpNext(ownOf(element)));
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
    ...(drawn.some((element) => carries(element, "Arrow", "accent"))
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

/**
 * The entries for the colours of the systems a display drew, and for a change of the consequences of no single system.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function systemsDrawn(key, { apart = false, board, none = "no system colour", systems = [] }) {
  const words =
    "an impact change of no single system: the impact as a whole, or a party outside this repository's systems";
  return [
    ...systemEntries(key, board.model, systems, { none }),
    ...(apart ? [boxEntry(`${key}/apart`, { tone: "neutral" }, words)] : []),
  ];
}

/**
 * The entries for how far the consequences are reconciled, and for a landed unit whose effect is not recorded yet.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function reconciliationEntries(key, { drawn }) {
  const isMissing = drawn.some((element) => element.key.endsWith("/own/missing") && element.state === "planned");
  const words = "a landed unit whose effect on the impact is not recorded yet";
  return [
    ...statesDrawn(key, RECONCILIATIONS, drawn),
    ...(isMissing ? [boxEntry(`${key}/missing`, { tone: "neutral", planned: true }, words)] : []),
  ];
}

/**
 * The entries of words alone that stand.
 * @param {string} key  the Legend's
 * @param {readonly (readonly [string, boolean, string])[]} entries  each its name, whether it stands, and its words
 * @returns {Entries}
 */
function wordEntries(key, entries) {
  return entries.flatMap(([name, isThere, words]) => (isThere ? [legendEntry(`${key}/${name}`, [], words)] : []));
}

/**
 * The entries for the Orbit of the parties: the change at its centre, and what a track is.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function partyEntries(key, { drawn }) {
  if (!drawn.some(({ kind }) => kind === "Orbit")) {
    return [];
  }
  const centre = Box({ key: `${key}/centre/sample`, tone: "neutral", corners: "round" });
  return [
    legendEntry(`${key}/centre`, [centre], "the change, at the centre"),
    legendEntry(`${key}/track`, [], "a party Orbit: one kind of party, further from the change outwards"),
  ];
}

// The key of what stands for an entry of the consequences in its colour: its Chip on the Orbit and its Row in the
// list of Who feels it, its Card on Consequences, and there a unit's Card.
//language=RegExp
const ENTRY_TONED = new RegExp(
  [
    String.raw`^who\/(?:orbit\/[^/]+|list)\/\d+$`,
    String.raw`^consequences\/(?:downstream|adaptation|api|conversion)\/\d+$`,
    String.raw`^consequences\/units\/unit\/[^/]+$`,
  ].join("|"),
  "u",
);

/**
 * The entries for how compatible the entries of the consequences are: a Box for each of red and yellow drawn, the
 * Pill of a compatibility where one is drawn, and, on Consequences, what a red or yellow Card names as a Tag.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function compatibilityEntries(key, { display, drawn }) {
  const tones = new Set(drawn.filter((element) => ENTRY_TONED.test(element.key)).map(toneOf));
  const pills = drawn.filter((element) => element.key.endsWith("/compatibility"));
  const meaning =
    display === "who"
      ? "the entry's compatibility, where its effect does not say so"
      : "the card's compatibility, where no mark on it says so";
  const isTagged = drawn.some((element) => element.kind === "Tag" && element.key.endsWith("/line/system"));
  const isPlain = [...tones].some((tone) => tone !== "critical" && tone !== "warning");
  const plain = isPlain ? "a system's colour: nothing breaks, nothing to note; " : "";
  return [
    ...(tones.has("critical")
      ? [boxEntry(`${key}/tone-breaking`, { tone: "critical" }, "breaking: a consumer breaks unless it adapts")]
      : []),
    ...(tones.has("warning")
      ? [
          boxEntry(
            `${key}/tone-notable`,
            { tone: "warning" },
            "worth noting: a deprecation or other non-breaking change",
          ),
        ]
      : []),
    ...statesDrawn(key, COMPATIBILITIES, pills, (state, look) => stateEntry(`${key}/${state}`, look, meaning)),
    ...wordEntries(key, [["tags", isTagged, `${plain}a red or yellow card names its system as a Tag`]]),
  ];
}

/**
 * The entries for what a consumer must change, each with what its look means where it has a meaning.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function needEntries(key, { drawn }) {
  const words = "what a consumer must change";
  return statesDrawn(key, NEEDS, drawn, (state, look) =>
    stateEntry(`${key}/${state}`, look, look.meaning === undefined ? words : `${words}: ${look.meaning}`),
  );
}

/**
 * The Badges some elements hold whose key ends with one of some names.
 * @param {readonly Types.BoardElement[]} drawn
 * @param {readonly string[]} names
 * @returns {readonly string[]}  their texts
 */
function badgesOf(drawn, names) {
  return drawn.flatMap((element) =>
    element.kind === "Badge" && names.some((name) => element.key.endsWith(`/${name}`)) ? [element.text] : [],
  );
}

/**
 * The entry for the release's Badge, with each mark drawn on any.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function releaseEntries(key, { drawn }) {
  const badges = badgesOf(drawn, ["release", "badge"]).filter((text) => text.startsWith("version · "));
  /** @param {string} mark */
  const has = (mark) => badges.some((text) => text.includes(mark));
  const words = [
    "version · …, the release this change takes",
    ...(has("new, unreleased")
      ? ["new, unreleased: the artifact has no release yet, so no existing version moves"]
      : []),
    ...(has("nothing published")
      ? ["nothing published: the change touches no published artifact, so no version moves"]
      : []),
    ...(has("rides ")
      ? [
          "rides …, unreleased: the change lands into the version named, already set and not yet released, and is " +
            "released with it, so no version moves",
        ]
      : []),
    ...(has("first release, ")
      ? [
          "first release, …: the change made the artifact's first release, at the version named, so there was no " +
            "earlier version to move",
        ]
      : []),
  ];
  return wordEntries(key, [["version", badges.length > 0, words.join("; ")]]);
}

/**
 * The entry for the two Badges of an API entry's stability tiers.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function tierEntries(key, { drawn }) {
  const badges = badgesOf(drawn, ["call", "implement"]);
  const words = [
    "call · … and implement · …, its stability tiers, to call it and to implement or subclass it, as its API entry " +
      "records them",
    ...(badges.includes("implement · closed") ? ["closed: nothing can implement it"] : []),
    ...(badges.some((text) => text.endsWith("not stated ?")) ? ["not stated ?: none recorded"] : []),
  ];
  return wordEntries(key, [["tiers", badges.length > 0, words.join("; ")]]);
}

/**
 * The tones of the parts of the Bars below a key, a tone that the constructor left out read as the one it stands
 * for: the part's holder's.
 * @param {readonly Types.BoardElement[]} drawn
 * @param {string} below  what a Bar's key begins with
 * @returns {ReadonlySet<Types.Tone>}  without the part that only fills a Bar to the longest, in the tone background
 */
function barTones(drawn, below) {
  return new Set(
    drawn.flatMap((element) =>
      element.kind === "Bar" && element.key.startsWith(below)
        ? element.parts.map((part) => part.tone ?? toneOf(element)).filter((tone) => tone !== "background")
        : [],
    ),
  );
}

/**
 * The entries for the parts of the Bars below a key, each by its tone.
 * @param {string} key
 * @param {ReadonlySet<Types.Tone>} tones
 * @param {readonly [string, string, string]} words  what the parts kept from the base, added and removed are
 * @returns {Entries}
 */
function barEntries(key, tones, [base, added, removed]) {
  /** @type {readonly (readonly [string, Types.Tone, string])[]} */
  const parts = [
    ["base", "neutral", base],
    ["added", "good", added],
    ["removed", "critical", removed],
  ];
  return parts.flatMap(([name, tone, text]) => (tones.has(tone) ? [boxEntry(`${key}/${name}`, { tone }, text)] : []));
}

/**
 * The entries for the ABI dumps: the parts of a dump's Bar, and what the check of removals found.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function dumpEntries(key, { drawn }) {
  const tones = barTones(drawn, "consequences/dumps/");
  return [
    ...barEntries(key, tones, ["members kept from the base", "members added", "members removed"]),
    ...statesDrawn(key, DUMP_CHECKS, drawn),
  ];
}

// The key of a new interface's Row.
//language=RegExp
const SEAM_ROW = /\/seams\/seam\/[^/]+$/u;
// The name of a class that supplies one.
//language=RegExp
const SEAM_SUPPLIED = /\/seams\/seam\/[^/]+\/supplied\/\d+\/name$/u;
// The Tag new of a supplied implementation the change added.
//language=RegExp
const SEAM_NEW = /\/seams\/seam\/[^/]+\/supplied\/\d+\/new$/u;
// A member that takes or returns one.
//language=RegExp
const SEAM_TAKEN = /\/seams\/seam\/[^/]+\/taken\/\d+$/u;
// The gate of one.
//language=RegExp
const SEAM_GATE = /\/seams\/seam\/[^/]+\/what\/gate$/u;
// The gap of one.
//language=RegExp
const SEAM_GAP = /\/seams\/seam\/[^/]+\/what\/gap$/u;

/**
 * The entries for the new interfaces and abstract classes of a dump, each where it is drawn.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function seamEntries(key, { drawn }) {
  /** @param {RegExp} form */
  const has = (form) => drawn.some((element) => form.test(element.key));
  const isReturned = drawn.some(
    (element) => element.kind === "CodeLabel" && SEAM_TAKEN.test(element.key) && element.text.endsWith(" ↩"),
  );
  const added = has(SEAM_NEW) ? "; new: the change added it" : "";
  return [
    ...wordEntries(key, [
      ["supplied", has(SEAM_SUPPLIED), `a supplied implementation, a nested one as .Name${added}`],
      ["returned", isReturned, "↩ a member that returns it"],
      ["gate", has(SEAM_GATE), "the opt-in gate its API entry names"],
      ["gap", has(SEAM_GAP), "⚠ gap: what the dump cannot show"],
    ]),
    ...(drawn.some((element) => SEAM_ROW.test(element.key) && toneOf(element) === "neutral")
      ? [boxEntry(`${key}/none`, { tone: "neutral" }, "no API entry with a system names it")]
      : []),
  ];
}

/**
 * The entries for the classes after each unit's merge: the parts of a unit's Bar, and the scale they stand on.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function mergeEntries(key, { drawn }) {
  const tones = barTones(drawn, "consequences/merges/");
  return [
    ...barEntries(key, tones, [
      "classes kept from the unit's base",
      "classes its merge added",
      "classes its merge removed",
    ]),
    ...wordEntries(key, [["scale", tones.size > 0, "one scale over all the units, the longest setting it"]]),
  ];
}

/**
 * The entries for the Rows against the stages, words alone: what a missing Cell and the count at a Row's end say, and
 * the two Tags of a Row no stage touches, each where it is drawn.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function matrixEntries(key, { drawn }) {
  const isThere = drawn.some((element) => element.key === "how-built/rows");
  const tags = textsOf(drawn, "Tag");
  return wordEntries(key, [
    ["empty", isThere, "no Cell of a stage in a Row: the stage does not touch it"],
    ["count", isThere, "<n> stages, how many touch the Row"],
    ["none", tags.has("no stage"), "no stage, a Row to be built that no stage names"],
    ["left", tags.has("left for later"), "left for later, a Row its verdict leaves as is"],
  ]);
}

/**
 * The entries for the lines by folder: a Box for each tone of a part that is no system's colour, what a part is, and
 * how the lines were read, where the record names the merge.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function lineEntries(key, { board, drawn }) {
  const bars = drawn.flatMap((element) => (element.kind === "ShareBar" ? [element] : []));
  const tones = new Set(bars.flatMap((bar) => bar.parts.map((part) => part.tone ?? toneOf(bar))));
  /** @type {readonly (readonly [string, Types.Tone, string])[]} */
  const boxes = [
    [
      "several",
      "strong-neutral",
      "code, tests or ABI dumps of several systems, or of a system with no colour on this board",
    ],
    ["documents", "neutral", "documents, build files and generated boards only: no system colour"],
    ["own", "background", "a folder's own files: what its folders leave of it"],
  ];
  const { base, merge } = board.lines?.record ?? {};
  return [
    ...boxes.flatMap(([name, tone, words]) => (tones.has(tone) ? [boxEntry(`${key}/${name}`, { tone }, words)] : [])),
    ...wordEntries(key, [
      [
        "part",
        bars.length > 0,
        "a part: the lines changed under the folder, added plus removed, of the kinds counted; a folder that holds " +
          "one folder alone is drawn as one with it",
      ],
      [
        "read",
        merge !== undefined,
        `read with git at the landing, the merge against its first parent (${base ?? "no parent"} → ${merge}); ` +
          "folders kept four levels below the repository's root, the largest files by name",
      ],
    ]),
  ];
}

// The key of what stands for the classes of no test set: a list's Group of them, and their Cell in a module's Row, a
// unit's among them, and in a Row's. A class's key holds its name after class/, so that no class is read so.
//language=RegExp
const OF_NO_SET = new RegExp(
  [
    String.raw`^tests\/(?:added|amended|relevant)\/set\/none$`,
    String.raw`^tests\/other\/(?:unit\/[^/]+\/)?module\/[^/]+\/set\/none$`,
    String.raw`^tests\/by-row\/row\/[^/]+\/set\/none$`,
  ].join("|"),
  "u",
);

/**
 * The entries for the test sets drawn, each a Box in its tone and its words. A set is drawn where an element carries
 * its tone; no test set, whose tone tells nothing, where what stands for its classes is.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function setEntries(key, { drawn }) {
  const tones = new Set(drawn.map(toneOf));
  const isNoSet = drawn.some((element) => OF_NO_SET.test(element.key));
  return namesOf(TEST_SETS)
    .filter((set) => (set === "none" ? isNoSet : tones.has(TEST_SETS[set].tone)))
    .map((set) => boxEntry(`${key}/${set}`, { tone: TEST_SETS[set].tone }, TEST_SETS[set].words));
}

// The key of the Pill of the worst result in a Cell of By Row.
//language=RegExp
const WORST = /^tests\/by-row\/row\/[^/]+\/set\/[^/]+\/worst$/u;

/**
 * The entries for the Rows and their classes, words alone: what a Cell of a test set says, and what is said of a Row
 * with no class, each where it is drawn.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function linkedEntries(key, { board, drawn }) {
  /** @param {string} words */
  const isSaid = (words) => drawn.some((element) => element.kind === "Text" && element.text === words);
  const rows = board.model.tracking ? "unit's Rows" : "Row";
  return wordEntries(key, [
    [
      "cell",
      drawn.some((element) => WORST.test(element.key)),
      `a Cell: the classes of that test set linked to the ${rows}, their tests, and the worst latest result among them`,
    ],
    ["none", isSaid("none linked"), "none linked, no class names this Row: not a failed test, and nothing pending"],
    ["unrecorded", isSaid("no tests recorded"), "no tests recorded, the unit's board records no test class"],
  ]);
}

/** What an Arrow from a unit to one it blocks says by its tone. */
const BLOCKS = Object.freeze(
  /** @type {const} */ ([
    ["landed", "neutral", "an Arrow: from a unit to one it blocks; it has landed"],
    ["open", "warning", "an Arrow in this tone: its blocker has not landed"],
  ]),
);

/**
 * The entries for what blocks what: a short Line with its head at the end, in the tone of each such Arrow drawn.
 * @param {string} key
 * @param {Display} display
 * @returns {Entries}
 */
function blockEntries(key, { drawn }) {
  return BLOCKS.filter(([, tone]) => drawn.some((element) => carries(element, "Arrow", tone))).map(
    ([name, tone, words]) =>
      legendEntry(`${key}/${name}`, [Line({ key: `${key}/${name}/sample`, tone, heads: "end" })], words),
  );
}

/**
 * The entries of a table's states that are drawn, each with the table's meaning.
 * @param {Readonly<Record<string, Look>>} looks
 * @returns {(key: string, display: Display) => Entries}
 */
function tableEntries(looks) {
  return (key, { drawn }) => statesDrawn(key, looks, drawn);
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
  systems: { head: "Systems", entries: systemsDrawn },
  reconciliation: { head: "The consequences", entries: reconciliationEntries },
  parties: { head: "The Orbit", entries: partyEntries },
  compatibilities: { head: "Compatibility", entries: compatibilityEntries },
  effects: { head: "Effects downstream", entries: tableEntries(EFFECTS) },
  needs: { head: "What a consumer must change", entries: needEntries },
  changes: { head: "API changes", entries: tableEntries(API_CHANGES) },
  release: { head: "The release", entries: releaseEntries },
  tiers: { head: "Stability tiers", entries: tierEntries },
  dumps: { head: "The ABI dumps", entries: dumpEntries },
  seams: { head: "New interfaces", entries: seamEntries },
  merges: { head: "After each merge", entries: mergeEntries },
  matrix: { head: "The Rows against the stages", entries: matrixEntries },
  lines: { head: "Lines by folder", entries: lineEntries },
  sets: { head: "Test sets", entries: setEntries },
  results: { head: "Latest results", entries: tableEntries(TEST_RESULTS) },
  linked: { head: "Rows and their classes", entries: linkedEntries },
  blocks: { head: "What blocks what", entries: blockEntries },
});

/**
 * The Legends of a display, each where it has an entry.
 * @param {string} key  the key each one's name follows
 * @param {readonly Types.BoardElement[]} elements  what the display drew
 * @param {readonly string[]} names  the Legends the display asks for, in their order; one that no Legend has is passed
 *   over
 * @param {Context} context  the board, and what else the display hands for its Legends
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
