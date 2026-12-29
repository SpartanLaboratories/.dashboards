// Holds the issue board's kind to the contract, on the fixture boards: the registry finds it for each board's data,
// makes the expected document of it and refuses data at fault; each expected document is valid and in the writer's
// form, the boards it opens are named by keys of the contract's form, the files it opens stand in the board's
// repository, and each key it chooses has its entry in the inspector; the expected documents together show every state
// the kind's tables hold; the Legends of a display explain what it draws, and nothing else, but for the Tabs Timeline
// and Run record, whose Legends the component cases hold; each board has its Tabs in their order, with the Context
// first in its footer; and the two further boards show each case that real boards brought, at its element.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BLOCKED, BUILDS, HOLDS, LOCALITIES } from "../../../../src/boards/dependencies.js";
import { AS_BUILT } from "../../../../src/boards/looks.js";
import { planBoard } from "../../../../src/boards/plan-board/kind.js";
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
  REVIEW_RESULTS,
  RUN_KINDS,
  STAGE_ENDS,
  STAGE_STATES,
  STATUSES,
  TEST_RESULTS,
} from "../../../../src/boards/plan-board/states.js";
import { IN_PLACE, VERDICTS } from "../../../../src/boards/reviews.js";
import { PATTERNS } from "../../../../src/elements/patterns.js";
import { validate } from "../../../../src/elements/validate.js";
import { boardKindOfDocument } from "../../../../src/kinds/registry.js";
import { boardKinds } from "../../../../src/kinds/shipped.js";
import { readContractJson, readSchema, writerFaults } from "../../contract/support.js";
import { fixtureBoards } from "../support.js";

/** @typedef {Record<string, unknown>} Held */

const BOARDS = fixtureBoards("plan-board");

//region Reading a document
/**
 * Every object of a JSON value, the value itself first, each before what it holds.
 * @param {unknown} value
 * @param {(object: Held) => boolean} [skips]  whether an object is left out with all it holds
 * @returns {readonly Held[]}
 */
function objectsOf(value, skips = () => false) {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  const object = /** @type {Held} */ (value);
  if (!Array.isArray(value) && skips(object)) {
    return [];
  }
  const own = Array.isArray(value) ? [] : [object];
  return [...own, ...Object.values(value).flatMap((held) => objectsOf(held, skips))];
}

/**
 * A field of an object that is a text.
 * @param {Held} object
 * @param {string} name
 * @returns {string}  empty where it is none
 */
function textIn(object, name) {
  const held = object[name];
  return typeof held === "string" ? held : "";
}

/** @param {Held} object */
function toneOf(object) {
  return textIn(object, "tone") || "neutral";
}

/** @param {Held} object */
function isLegend({ kind }) {
  return kind === "Legend";
}

/**
 * The actions of a kind in all the expected documents.
 * @param {string} name
 * @returns {readonly Held[]}
 */
function actionsOf(name) {
  return BOARDS.flatMap(({ expected }) => objectsOf(readContractJson(expected))).filter(({ kind }) => kind === name);
}
//endregion

//region States
/**
 * Whether what is drawn says a word: alone, first and followed by more, or last.
 * @param {string} text
 * @param {string} word
 */
function says(text, word) {
  return text === word || text.startsWith(`${word} `) || text.endsWith(` ${word}`);
}

/**
 * Whether an object draws a state in its tone: a Pill or a side of a DualStatePill that has its glyph and says its
 * word, a Tag of its glyph and its word, or a slot, which has neither a kind nor a glyph, whose text ends with a
 * colon and its word.
 * @param {Held} object
 * @param {{ readonly glyph: string; readonly tone: string; readonly word: string }} look
 */
function draws(object, { glyph, tone, word }) {
  const text = textIn(object, "text");
  if (toneOf(object) !== tone) {
    return false;
  }
  if (object["kind"] === "Tag") {
    return text === `${glyph} ${word}`;
  }
  return object["glyph"] === undefined
    ? object["kind"] === undefined && text.endsWith(`: ${word}`)
    : object["glyph"] === glyph && says(text, word);
}
//endregion

//region Legends
// The key of what draws dependencies, or the issues held up: its Legend is made from the data.
//language=RegExp
const FROM_DATA = /\/facts\/(?:depends|holds)$/u;
// The key of a head Cell of the Tab Design.
//language=RegExp
const HEAD_CELL = /^design\/head\//u;
// What a Pill says besides its state's word: the review it is of, or a count before the word; the branch it landed
// into, the time it lacks, that it was chosen, or figures after the word, the counts of a test class's run among
// them.
const BESIDE = new RegExp(
  [
    //language=RegExp
    String.raw`^Quality Review \d+ · |^\d+ (?=\D)| into .*$| · time not recorded$| · chosen$`,
    //language=RegExp
    String.raw` · \d+ of \d+ units?$| · \d+ (?:passed|failed|skipped)\b.*$`,
  ].join("|"),
  "gu",
);
// The key of a Row or of a Card that stands in its system's colour: an option on Decisions, a Row as built on Final
// state, and a unit on Landing Order.
//language=RegExp
const IN_SYSTEM_TONE = new RegExp(
  [
    String.raw`^decisions\/shown\/[^/]+\/option\/[^/]+\/[^/]+$`,
    String.raw`^final\/shown\/[^/]+\/row\/[^/]+$`,
    String.raw`^landing-order\/unit\/[^/]+$`,
  ].join("|"),
  "u",
);
// The same, of the changes from the planned consequences.
//language=RegExp
const CHANGE_CARD = /^final\/changes\/(?:own\/\d+|units\/unit\/[^/]+)$/u;
// The key of a part of the bar of the statements by state, its state last.
//language=RegExp
const STATEMENTS_PART = /^final\/statements\/bar\/([^/]+)$/u;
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
// The key of a unit's Row among the classes after each merge.
//language=RegExp
const MERGE_ROW = /^consequences\/merges\/unit\/[^/]+$/u;
// The key of a new interface's Row, and of what it holds that a Legend explains, its name last.
//language=RegExp
const SEAM_ROW = /\/seams\/seam\/[^/]+$/u;
//language=RegExp
const SEAM_PART = /\/seams\/seam\/[^/]+\/(?:(supplied)\/\d+\/name|(taken)\/\d+|what\/(gate|gap))$/u;
// The key of a part of a Bar of the ABI dumps or of the merges: which of the two, and the part's name.
//language=RegExp
const BAR_PART = /^consequences\/(dumps|merges)\/.*\/bar\/([^/]+)$/u;
// The Tags that say what a thing is by its word alone, by their keys: a party's kind and a stage's.
//language=RegExp
const KIND_TAG = /\/(?:kind\/tag|line\/kind)$/u;
// The key of the Tag of a phase on a line of the trail, which says its own word.
//language=RegExp
const PHASE_TAG = /^context\/trail\/(?:milestone|line)\/\d+\/phase$/u;
// The key of a system's name among the documents of the Context, in its colour.
//language=RegExp
const SYSTEM_NAME = /^context\/documents\/system\/[^/]+\/name$/u;
// The key of a Row of the Rows by stage, which stands in its system's colour.
//language=RegExp
const STAGED_ROW = /^how-built\/row\/[^/]+$/u;
// The key of a part of a bar of the lines by folder.
//language=RegExp
const LINES_PART = /^how-built\/lines\/(?:without|with)\/(?:.*\/)?bar\/(?:own|folder\/[^/]+)$/u;
// The key of what stands for the classes of one test set on the Tab Tests, the set's name last: a list's Group of a
// set, and a Cell of a set in a module's Row, a unit's among them, and in a Row's.
//language=RegExp
const OF_A_SET = new RegExp(
  [
    String.raw`^tests\/(?:added|amended|relevant)\/set\/([^/]+)$`,
    String.raw`^tests\/other\/(?:unit\/[^/]+\/)?module\/[^/]+\/set\/([^/]+)$`,
    String.raw`^tests\/by-row\/row\/[^/]+\/set\/([^/]+)$`,
  ].join("|"),
  "u",
);
// The key of a Row of By Row, which stands in its system's colour, and of what its last Cell says.
//language=RegExp
const LINKED_ROW = /^tests\/by-row\/row\/[^/]+$/u;
//language=RegExp
const LINKED_END = /^tests\/by-row\/row\/[^/]+\/end\/words$/u;
// The key of the Pill of the worst result in a Cell of By Row.
//language=RegExp
const WORST = /^tests\/by-row\/row\/[^/]+\/set\/[^/]+\/worst$/u;
// A test set's tone, the set's name last.
//language=RegExp
const SET_TONE = /^test-set-(.+)$/u;
/** What the last Cell of a Row of By Row says of a Row with no class, each with the name of its entry. */
const NONE_LINKED = Object.freeze(
  /** @type {Readonly<Record<string, string>>} */ ({
    "none linked": "linked/none",
    "no tests recorded": "linked/unrecorded",
  }),
);
/** What the two Tags at the end of a Row no stage touches say, each with the name of its entry. */
const NO_STAGE_TAGS = Object.freeze(
  /** @type {Readonly<Record<string, string>>} */ ({ "no stage": "matrix/none", "left for later": "matrix/left" }),
);
/** The marks of a release, each with the name a Legend's entry is told by. */
const RELEASE_MARKS = Object.freeze([
  ["new, unreleased", "release new"],
  ["nothing published", "release published"],
  ["rides ", "release rides"],
  ["first release, ", "release first"],
]);
// The step of a unit's run.
//language=RegExp
const AT_STEP = /^run at .*$/u;
// The kind of a gap or of a verdict, by its key.
//language=RegExp
const KIND = /\/(gap|verdict)\/kind$/u;

/**
 * The marks of an element, each as its kind and its tone, which is the element's where it has none of its own.
 * @param {Held} element
 * @returns {readonly string[]}
 */
function marksIn(element) {
  const marks = /** @type {readonly Held[]} */ (element["marks"] ?? []);
  return marks.map((mark) => `${textIn(mark, "kind")} ${textIn(mark, "tone") || toneOf(element)}`);
}

/**
 * What the marks of an element of a display are, each by what a Legend calls it.
 * @param {Held} element
 * @returns {readonly string[]}
 */
function markLooks(element) {
  const isHead = HEAD_CELL.test(textIn(element, "key"));
  // The Tag stands in the element that carries the Ring, and in none within it that carries a Ring of its own.
  const hasRing = (/** @type {Held} */ held) => held !== element && marksIn(held).includes("Ring accent");
  const isNext = objectsOf(element, hasRing).some(({ kind, text }) => kind === "Tag" && text === "UP NEXT");
  const still = isNext ? "next" : "held";
  return marksIn(element).map((mark) => {
    switch (mark) {
      case "FullPulse accent":
        return isHead ? "column" : "active";
      case "Ring accent":
        return isHead ? "column-held" : still;
      case "Arrow accent":
        return "charging";
      // An Arrow from a unit to one it blocks, by whether the unit it goes from has landed.
      case "Arrow neutral":
        return "blocks/landed";
      case "Arrow warning":
        return "blocks/open";
      default:
        return mark;
    }
  });
}

/**
 * What the tone of what stands for an entry of the consequences is, by what a Legend calls it.
 * @param {string} tone
 * @returns {string}
 */
function entryLook(tone) {
  if (tone === "critical") {
    return "tone-breaking";
  }
  return tone === "warning" ? "tone-notable" : `tone ${tone}`;
}

/**
 * The name of a part of a Bar of the ABI dumps or of the merges, by its tone.
 * @param {string} tone
 * @returns {string}
 */
function partName(tone) {
  if (tone === "good") {
    return "added";
  }
  return tone === "critical" ? "removed" : "base";
}

/**
 * What the tone of a part of a bar of the lines by folder is, by what a Legend calls it: a system's colour by its
 * tone, and the three that are no system's by their entries.
 * @param {string} tone
 * @returns {string}
 */
function linesLook(tone) {
  const names = /** @type {Readonly<Record<string, string>>} */ ({
    "strong-neutral": "lines/several",
    neutral: "lines/documents",
    background: "lines/own",
  });
  return names[tone] ?? `tone ${tone}`;
}

/**
 * The looks an element of a display draws that a Legend is to explain.
 * @param {Held} element
 * @returns {readonly string[]}
 */
function looksOf(element) {
  const [key, text] = [textIn(element, "key"), textIn(element, "text")];
  const tone = toneOf(element);
  const looks = [...markLooks(element)];
  // What stands for the classes of a test set brings that set's entry, and so does a set's tone wherever it is drawn.
  const [ofSet] = (OF_A_SET.exec(key) ?? []).slice(1).filter((name) => name !== undefined);
  const [, toned] = SET_TONE.exec(tone) ?? [];
  looks.push(...(ofSet === undefined ? [] : [`sets/${ofSet}`]), ...(toned === undefined ? [] : [`sets/${toned}`]));
  switch (element["kind"]) {
    case "Pill": {
      // The words as the Legend has them: the state's alone, with a stand-in for the step and for the number.
      const word = text.replace(BESIDE, "").replace(AT_STEP, "run at <step>").replace("blocked by", "blocked by #n");
      looks.push(`${textIn(element, "glyph")} ${word}, ${tone}`);
      if (text.endsWith("time not recorded")) {
        looks.push("late");
      }
      // The worst result in a Cell of By Row: what such a Cell is.
      looks.push(...(WORST.test(key) ? ["linked/cell"] : []));
      break;
    }
    case "Tag": {
      const [, column] = KIND.exec(key) ?? [];
      if (column !== undefined) {
        looks.push(`${column}: ${text}`);
      } else if (text.startsWith("✎")) {
        looks.push(`${text}, ${tone}`);
      } else if (key.endsWith("/line/system")) {
        // The system of a red or yellow Card.
        looks.push("tags");
      } else if (SEAM_ROW.test(key.split("/supplied/")[0] ?? "") && key.endsWith("/new")) {
        looks.push("seams/new");
      } else if (key.startsWith("how-built/row/") && NO_STAGE_TAGS[text] !== undefined) {
        // Why a Row of the Rows by stage has no stage.
        looks.push(NO_STAGE_TAGS[text] ?? "");
      } else if (key.startsWith("context/") && text === "UP NEXT") {
        // In the Context the Tag stands with no Ring, and the Legend of the marks explains it all the same.
        looks.push("next");
      } else if (!KIND_TAG.test(key) && !PHASE_TAG.test(key)) {
        // UP NEXT is explained with the Ring it stands with; an archived one, by the Legend of the systems, at the
        // board's end.
        assert.ok(["UP NEXT", "⊟ archived"].includes(text), `the Tag ${text}`);
      }
      break;
    }
    case "Card":
    case "Row":
      if (
        IN_SYSTEM_TONE.test(key) ||
        CHANGE_CARD.test(key) ||
        MERGE_ROW.test(key) ||
        STAGED_ROW.test(key) ||
        LINKED_ROW.test(key)
      ) {
        looks.push(`tone ${tone}`);
      } else if (ENTRY_TONED.test(key)) {
        looks.push(entryLook(tone));
      } else if (SEAM_ROW.test(key)) {
        looks.push(tone === "neutral" ? "seams/none" : `tone ${tone}`);
      } else if (element["kind"] === "Card" && key.startsWith("wip")) {
        looks.push(...(tone === "neutral" ? [] : [`Card ${tone}`]));
      }
      break;
    case "Orbit":
      looks.push("parties/centre", "parties/track");
      break;
    case "Label":
      // A system's name in its colour, among the documents of the Context.
      looks.push(...(SYSTEM_NAME.test(key) ? [`tone ${tone}`] : []));
      break;
    case "Badge":
      if (key.endsWith("/call") || key.endsWith("/implement")) {
        looks.push(
          "tiers",
          ...(text === "implement · closed" ? ["tiers closed"] : []),
          ...(text.endsWith("not stated ?") ? ["tiers unstated"] : []),
        );
      } else {
        assert.ok(text.startsWith("version · "), `the Badge ${key}`);
        looks.push(
          "release",
          ...RELEASE_MARKS.flatMap(([mark, name = ""]) => (text.includes(mark ?? "") ? [name] : [])),
        );
      }
      break;
    case "Bar":
      for (const part of /** @type {readonly Held[]} */ (element["parts"] ?? [])) {
        const [, bars, name] = BAR_PART.exec(textIn(part, "key")) ?? [];
        assert.ok(bars !== undefined, `the part ${textIn(part, "key")}`);
        // What the longest Bar leaves over is explained by the words on the scale.
        looks.push(name === "rest" ? "merges/scale" : `${bars}/${partName(textIn(part, "tone") || tone)}`);
        looks.push(...(bars === "merges" ? ["merges/scale"] : []));
      }
      break;
    case "CodeLabel": {
      const [, supplied, taken, what] = SEAM_PART.exec(key) ?? [];
      const returned = taken !== undefined && text.endsWith(" ↩") ? ["seams/returned"] : [];
      looks.push(
        ...(supplied === undefined ? [] : ["seams/supplied"]),
        ...returned,
        ...(what === "gate" ? ["seams/gate"] : []),
      );
      break;
    }
    case "ShareBar":
      for (const part of /** @type {readonly Held[]} */ (element["parts"] ?? [])) {
        if (LINES_PART.test(textIn(part, "key"))) {
          // A part of the lines by folder: what a part is, and its tone, which is its bar's where it writes none.
          looks.push("lines/part", linesLook(textIn(part, "tone") || tone));
          continue;
        }
        const [, state = ""] = STATEMENTS_PART.exec(textIn(part, "key")) ?? [];
        const look = AS_BUILT[/** @type {keyof typeof AS_BUILT} */ (state)];
        assert.ok(look !== undefined, `the part ${textIn(part, "key")}`);
        // A part's tone is its bar's where it writes none.
        looks.push(`${look.glyph} ${look.word}, ${textIn(part, "tone") || tone}`);
      }
      break;
    case "Group":
      // A landed unit whose effect on the consequences is not recorded: its line is dashed.
      looks.push(...(key.endsWith("/own/missing") && element["state"] === "planned" ? ["missing"] : []));
      // The Rows by stage: what a missing Cell and the count at a Row's end say.
      looks.push(...(key === "how-built/rows" ? ["matrix/empty", "matrix/count"] : []));
      break;
    case "Chip":
      looks.push(
        ...(ENTRY_TONED.test(key) ? [entryLook(tone)] : []),
        ...(text === "Now" ? ["now"] : []),
        // A section number read from its link alone.
        ...(text.startsWith("§") && text.endsWith("?") ? ["guessed"] : []),
      );
      break;
    case "Text":
      // The findings of a review that are counted begin with their number.
      looks.push(...(key.endsWith("/findings") && Number.parseInt(text, 10) >= 0 ? ["findings"] : []));
      looks.push(...(SEAM_PART.exec(key)?.[3] === "gap" ? ["seams/gap"] : []));
      // What is said of a Row of By Row that no class is linked to.
      looks.push(...(LINKED_END.test(key) && NONE_LINKED[text] !== undefined ? [NONE_LINKED[text] ?? ""] : []));
      break;
    default:
  }
  return looks;
}

/**
 * The looks an entry of a display's Legends explains, in the words of looksOf.
 * @param {Held} entry
 * @returns {readonly string[]}
 */
function explainedBy(entry) {
  // A key ends with its Legend's name and the entry's.
  const [legend = "", name = ""] = textIn(entry, "key").split("/").slice(-2);
  const [first = {}, ...others] = /** @type {readonly Held[]} */ (entry["children"]);
  const words = textIn(others.at(-1) ?? first, "text");
  const [head = ""] = words.split(", ");
  // The other entries of dependencies explain what FROM_DATA leaves out.
  if (legend === "dependencies" && name !== "blocked") {
    return [];
  }
  if (legend === "kinds") {
    const [kinds = ""] = words.split(": ");
    return kinds.split(", ").map((kind) => `${name}: ${kind}`);
  }
  if (legend === "marks" || ["late", "guessed", "findings", "now"].includes(name)) {
    return [name];
  }
  if (legend === "systems") {
    // A colour's entry by its tone; a change of no single system has none.
    return [`tone ${name === "apart" ? "neutral" : name}`];
  }
  if (legend === "reconciliation" && name === "missing") {
    return [name];
  }
  if (legend === "compatibilities" && ["tone-breaking", "tone-notable", "tags"].includes(name)) {
    return [name];
  }
  if (
    legend === "parties" ||
    legend === "merges" ||
    legend === "matrix" ||
    legend === "sets" ||
    legend === "linked" ||
    legend === "blocks" ||
    (legend === "dumps" && ["base", "added", "removed"].includes(name))
  ) {
    return [`${legend}/${name}`];
  }
  if (legend === "lines") {
    // How the lines were read is said from the record, and of no look.
    return name === "read" ? [] : [`lines/${name}`];
  }
  if (legend === "seams") {
    // The entry of a supplied implementation says too what marks one the change added.
    return [`seams/${name}`, ...(name === "supplied" && words.includes("; new: ") ? ["seams/new"] : [])];
  }
  if (legend === "release") {
    return ["release", ...RELEASE_MARKS.flatMap(([mark, as = ""]) => (words.includes(`; ${mark}`) ? [as] : []))];
  }
  if (legend === "tiers") {
    return [
      "tiers",
      ...(words.includes("; closed: ") ? ["tiers closed"] : []),
      ...(words.includes("; not stated ?: ") ? ["tiers unstated"] : []),
    ];
  }
  if (name.startsWith("card-")) {
    return [`Card ${toneOf(first)}`];
  }
  return [`${head}, ${toneOf(first)}`, ...marksIn(first)];
}

/**
 * Texts, each once, sorted.
 * @param {readonly string[]} texts
 */
function onceEach(texts) {
  return [...new Set(texts)].sort();
}
//endregion

//region The Tabs and the cases of real boards
/**
 * The key of each Tab, by its words without a count.
 * @type {Readonly<Record<string, string>>}
 */
const TAB_KEYS = Object.freeze({
  Design: "tab/design",
  Timeline: "tab/timeline",
  Decisions: "tab/decisions",
  "As built": "tab/as-built",
  "Final state": "tab/as-built/final",
  "Who feels it": "tab/as-built/who",
  Consequences: "tab/as-built/consequences",
  "How it was built": "tab/as-built/how-built",
  Tests: "tab/tests",
  "By Row": "tab/tests/by-row",
  Added: "tab/tests/added",
  Amended: "tab/tests/amended",
  Relevant: "tab/tests/relevant",
  Other: "tab/tests/other",
  "Landing Order": "tab/landing-order",
  "Run record": "tab/record",
});

const ISSUE = "Final state, Who feels it, Consequences, How it was built";
const TRACKING = "Final state, Who feels it, Consequences";
const B = "other-owner/!.example-boards/docs/plans";
const P = "other-owner/example-plans/docs/plans";

/**
 * Each board by its key below the fixture boards' folder, in the index's order: the Tabs that stand after As built
 * and Tests, the sub-Tabs of As built, and those of Tests with their counts.
 * @type {readonly (readonly [string, string, string, string])[]}
 */
const TABS = Object.freeze([
  [
    "example-owner/example-repo/docs/plans/55-client",
    "Landing Order, Run record",
    TRACKING,
    "By Row, Added 1, Amended 1, Relevant 1, Other 40",
  ],
  ["example-owner/example-repo/docs/plans/38-empty-greeting", "", ISSUE, "Added 0, Amended 0, Relevant 0, Other 0"],
  [
    "example-owner/example-app/docs/plans/36-greeting-checks/38-empty-greeting",
    "",
    ISSUE,
    "By Row, Added 2, Amended 4, Relevant 3, Other 91",
  ],
  [`${B}/10-vault/11-record-form`, "", ISSUE, "By Row, Added 8, Amended 0, Relevant 1, Other 0"],
  [`${B}/10-vault/12-index`, "", ISSUE, "By Row, Added 2, Amended 1, Relevant 0, Other 0"],
  [`${B}/10-vault/13-writing`, "", ISSUE, "Added 0, Amended 0, Relevant 0, Other 0"],
  [`${B}/10-vault/14-compaction`, "", ISSUE, "Added 0, Amended 0, Relevant 0, Other 0"],
  [`${B}/10-vault/15-export`, "", ISSUE, "Added 0, Amended 0, Relevant 0, Other 0"],
  [`${B}/10-vault/16-old-format`, "", ISSUE, "Added 0, Amended 0, Relevant 0, Other 0"],
  [`${B}/17-read-twice`, "", ISSUE, "Added 0, Amended 0, Relevant 0, Other 0"],
  [`${B}/18-reader-cache`, "Landing Order, Run record", TRACKING, "Added 0, Amended 0, Relevant 0, Other 0"],
  // A roadmap with no unit yet: no unit has a run or a filing day, so it has no Run record.
  [`${B}/20-two-places`, "Landing Order", TRACKING, "Added 0, Amended 0, Relevant 0, Other 0"],
  ["example-owner/example-lib/docs/plans/70-live-checks", "", ISSUE, "Added 0, Amended 0, Relevant 0, Other 0"],
  [`${P}/60-one-reader`, "Landing Order, Run record", TRACKING, "Added 0, Amended 0, Relevant 0, Other 0"],
  [`${P}/61-list-order`, "", ISSUE, "By Row, Added 4, Amended 0, Relevant 1, Other 21"],
  [`${P}/70-every-step`, "Landing Order, Run record", TRACKING, "By Row, Added 1, Amended 0, Relevant 0, Other 0"],
  [
    "other-owner/example-books/docs/plans/2-page-reader",
    "Landing Order, Run record",
    TRACKING,
    "By Row, Added 2, Amended 1, Relevant 1, Other 35",
  ],
  ["other-owner/example-parts/docs/plans/3-parts-form", "", ISSUE, "Added 0, Amended 0, Relevant 0, Other 0"],
]);

// A Tab's words with a count after them: the words, then the count.
//language=RegExp
const COUNTED_TAB = /^(.*?)(?: \d+)?$/u;

/**
 * The Tabs a list of their words names, each as its key and its words.
 * @param {string} list  the words of each, with its count where it has one, parted by a comma and a space
 * @returns {readonly string[]}
 */
function tabsNamed(list) {
  return list === "" ? [] : list.split(", ").map((words) => `${TAB_KEYS[words.replace(COUNTED_TAB, "$1")]}: ${words}`);
}

/**
 * The Tabs among a list of objects, in their order, each as its key and its words.
 * @param {readonly Held[]} objects
 * @returns {readonly string[]}
 */
function tabsIn(objects) {
  return objects.filter(({ kind }) => kind === "Tab").map((tab) => `${textIn(tab, "key")}: ${textIn(tab, "text")}`);
}

/**
 * What the kind makes of a fixture board, as the JSON its document holds.
 * @param {string} folder  the board's folder below the fixture boards' folder
 * @returns {Held}
 */
function madeOf(folder) {
  const board = BOARDS.find(({ key }) => key === `${folder}/plan.json`);
  assert.ok(board !== undefined, folder);
  const made = planBoard.makeTree(board.documents());
  assert.ok(made.success, folder);
  return JSON.parse(JSON.stringify(made.value));
}

/**
 * What an element says: its own text, else its own time, else the texts and times of all it holds, in their order,
 * with a space between them.
 * @param {Held} element
 * @returns {string}
 */
function wordsOf(element) {
  const own = textIn(element, "text") || textIn(element, "time");
  return (
    own ||
    objectsOf(element)
      .map((object) => textIn(object, "text") || textIn(object, "time"))
      .filter((words) => words !== "")
      .join(" ")
  );
}

const BOOKS = "other-owner/example-books/docs/plans/2-page-reader";
const PARTS = "other-owner/example-parts/docs/plans/3-parts-form";
const FIX = "wip/steps/remediation/visit/2027-03-09T10:30:00Z/body";

/**
 * A case that real boards brought, at its element: the board; the element's key; then what it says, `begins` for
 * the words it begins with, `tone` and `state` where the case is told by them, `without` for words that nothing in
 * it says, and `absent` for an element that must not stand.
 * @typedef {{
 *   readonly board: string;
 *   readonly at: string;
 *   readonly says?: string;
 *   readonly begins?: string;
 *   readonly tone?: string;
 *   readonly state?: string;
 *   readonly without?: string;
 *   readonly absent?: true;
 * }} RealCase
 */

/** @type {readonly RealCase[]} */
const REAL_CASES = Object.freeze([
  // The step Document while a board's own run is at it.
  { board: BOOKS, at: "wip/phase/now", says: "Now: Document" },
  {
    board: BOOKS,
    at: "wip/phase/now/body/words",
    begins: "The documents are brought up to the build on the branch: ",
  },
  // The unit up next where nothing holds it up.
  { board: BOOKS, at: "wip/next/words", says: "Not started." },
  { board: BOOKS, at: "header/chain/progress/next", says: "#21 up next", without: "blocked by" },
  // A visit whose start is taken from the end of the one before it, on a run that has waited: the end of the wait,
  // then the end of the visit before.
  {
    board: PARTS,
    at: "tile/timeline/visit/plan/to-2027-03-08T13:00:00Z/start/at",
    says: "2027-03-08T11:15:00Z",
  },
  {
    board: PARTS,
    at: "tile/timeline/visit/branch/to-2027-03-08T13:05:00Z/start/at",
    says: "2027-03-08T13:00:00Z",
  },
  // A step's first commit, at 08:05, beside a start the board knows already.
  {
    board: PARTS,
    at: "tile/timeline/visit/research/2027-03-08T07:50:00Z/start/at",
    says: "2027-03-08T07:50:00Z",
  },
  // A review that the run's fix does not answer: its route is the full one.
  { board: PARTS, at: "tile/reviews/bar/1", says: "Quality Review 1: other findings", tone: "critical" },
  // A review whose findings the run fixed on the spot.
  {
    board: PARTS,
    at: "tile/reviews/bar/2",
    says: "Quality Review 2: minor findings only, or an on-the-spot fix",
    tone: "warning",
  },
  // An interview that recorded no question.
  {
    board: PARTS,
    at: "wip/steps/interview/visit/2027-03-08T07:10:00Z/body/words",
    says: "No interview question was recorded.",
  },
  // A fix with no stage, or no route, recorded.
  { board: PARTS, at: `${FIX}/words`, says: "No stage was recorded." },
  { board: PARTS, at: `${FIX}/route`, absent: true },
  // A stage that was not done.
  {
    board: PARTS,
    at: "wip/steps/implementation/visit/2027-03-08T13:05:00Z/body/stages/stage/S3",
    says: "S3 · The guide · not started",
    state: "planned",
  },
  // A merge that names no pull request.
  {
    board: PARTS,
    at: "wip/steps/merge/visit/2027-03-09T15:00:00Z/body/words/1",
    says: "The pull request was merged.",
  },
  // The units filed, told from the board where no visit records that step.
  { board: BOOKS, at: "wip/phase/steps/sub-issues/recorded/units", says: "5 of 5 units filed as sub-issues" },
  // A point raised at a step or by an event.
  { board: PARTS, at: "wip/now/open/1/raised", says: "raised at Research" },
  { board: PARTS, at: "wip/now/open/2/raised", says: "raised at Plan" },
  { board: PARTS, at: "wip/now/open/3/raised", says: "raised at plan-stage" },
  // A question answered with no words of the answer.
  {
    board: PARTS,
    at: "wip/steps/plan/visit/2027-03-08T09:30:00Z/asked/1/answer",
    says: "answered 2027-03-08T11:15:00Z",
  },
  // A line that says where a run stopped.
  {
    board: PARTS,
    at: "wip/steps/document/recorded/trail/1",
    says: "2027-03-09T13:20:00Z Halted during the Document step: which form the guide shows",
  },
  { board: PARTS, at: "wip/steps/document/recorded/trail/2", says: "2027-03-09T13:50:00Z Resumed at Document" },
  // A commit with no branch or tag named.
  { board: PARTS, at: "header/facts/as-built", says: "as built 5c6d7e8 2027-03-09 PR #4" },
  { board: PARTS, at: "header/facts/as-built/text", absent: true },
  // A unit whose repository holds no ABI dump.
  {
    board: BOOKS,
    at: "design/row/reader-core/built/dump",
    says: "ABI dump · no ABI dump in this repository at its merge",
  },
  // A system that names no top system.
  { board: PARTS, at: "legend/systems/system-9/words", says: "Parts" },
  // A # in prose that begins no reference.
  {
    board: PARTS,
    at: "header/function/1",
    says: "Gives a part one form, with a # before its number, so that one reader reads every page.",
  },
  {
    board: PARTS,
    at: "design/row/one-form/gap/text/1",
    says: "A part stands as a list or as a line, as pages/cover/title#2 does.",
  },
]);
//endregion

describe("src/boards/plan-board/kind.js, on the fixture boards", () => {
  it("is found by the registry for each board's data, and makes its expected document of it", () => {
    // As many as the contract's index names of this kind.
    assert.equal(BOARDS.length, 18);
    for (const { key, documents, expected } of BOARDS) {
      const kind = boardKindOfDocument(boardKinds, documents()[0]);
      assert.equal(kind?.id, "plan-board", key);
      const made = kind.makeTree(documents());
      assert.ok(made.success, key);
      assert.deepEqual(validate(made.value), [], key);
      assert.deepEqual(made.value, readContractJson(expected), key);
    }
  });

  it("refuses no document, another schema, a field at fault and substages nested too deep", () => {
    const board = { schema: "plan-board/1", repo: "o/r", issue: 1, folder: "docs/plans/1-a" };
    // Substages nest 32 levels deep at most: s33 is one level more.
    const deepest = { id: "s33", label: "A step", state: "todo" };
    const nested = Array.from({ length: 32 }).reduce(
      (/** @type {object} */ below, _, index) => ({ ...deepest, id: `s${32 - index}`, steps: [below] }),
      deepest,
    );
    const stage = { id: "S1", label: "A stage", state: "current", steps: [nested] };
    /** @type {readonly (readonly [readonly unknown[], string])[]} */
    const refused = [
      [[], "data-document at ''"],
      [[{ ...board, schema: "plan-board/2" }], "data-document at '/schema'"],
      [[{ ...board, rows: [{ name: "A Row" }] }], "field-required at '/rows/0'"],
      [
        [{ ...board, wip: { phase: "implementation", stages: [stage] } }],
        `tree-depth at '/wip/stages/0${"/steps/0".repeat(32)}/steps'`,
      ],
    ];
    for (const [documents, problem] of refused) {
      const made = planBoard.makeTree(documents);
      assert.ok(!made.success, problem);
      assert.deepEqual(
        made.problems.map(({ rule, at }) => `${rule} at '${at}'`),
        [problem],
      );
    }
  });

  it("has each expected document valid and in the writer's form", () => {
    const schema = readSchema("board-elements");
    for (const { key, expected } of BOARDS) {
      const document = readContractJson(expected);
      assert.deepEqual(validate(document), [], key);
      assert.deepEqual(writerFaults(document, schema), [], key);
    }
  });

  it("names every board it opens by a document key", () => {
    const form = PATTERNS.documentKey;
    const boards = actionsOf("openBoard").map(({ board }) => String(board));
    assert.ok(boards.length > 0);
    // 160 is the most characters a document key holds.
    assert.deepEqual(
      boards.filter((board) => !form.test(board) || board.length > 160),
      [],
    );
  });

  it("opens no file outside the board's repository", () => {
    const paths = actionsOf("openFile").map(({ path }) => String(path));
    assert.ok(paths.length > 0);
    const isOutside = (/** @type {string} */ path) =>
      path.startsWith("/") || ["..", "\\", ":"].some((part) => path.includes(part));
    assert.deepEqual(paths.filter(isOutside), []);
  });

  it("shows every state its tables hold in one expected document or another", () => {
    const documents = BOARDS.map(({ expected }) => readContractJson(expected));
    const drawn = documents.flatMap((document) => objectsOf(document, isLegend));
    const { unused, ...results } = REVIEW_RESULTS;
    const tables = {
      STATUSES,
      HEAD_STATES,
      OPTION_STATES,
      RESEARCH_STATES,
      POINT_STATES,
      STAGE_STATES,
      PLAN_STAGE_STATES,
      RUN_KINDS,
      results,
      RECONCILIATIONS,
      COMPATIBILITIES,
      EFFECTS,
      NEEDS,
      API_CHANGES,
      DUMP_CHECKS,
      STAGE_ENDS,
      TEST_RESULTS,
      AS_BUILT,
      VERDICTS,
      BUILDS,
      LOCALITIES,
      HOLDS,
      BLOCKED: { BLOCKED },
    };
    for (const [name, table] of Object.entries(tables)) {
      for (const [state, look] of Object.entries(table)) {
        assert.ok(
          drawn.some((object) => draws(object, look)),
          `${name}: ${state} is shown`,
        );
      }
    }
    for (const { words } of Object.values(IN_PLACE)) {
      assert.ok(
        drawn.some(({ kind, text }) => kind === "Tag" && text === words),
        words,
      );
    }
    // An empty slot is drawn with no words: its Legend alone names it.
    const legends = documents.flatMap((document) => objectsOf(document)).filter(isLegend);
    assert.ok(
      legends.flatMap((legend) => objectsOf(legend)).some(({ text }) => text === unused.word),
      unused.word,
    );
  });

  it("explains in a Legend each look a display draws, and no other", () => {
    // Each display but the Tabs Timeline and Run record, whose Legends the component cases hold, and how many of the
    // eighteen boards have it; a display is walked to where another begins.
    const displays = new Map([
      ["wip", 0],
      ["tab/design", 0],
      ["tab/decisions", 0],
      ["tab/as-built/final", 0],
      ["tab/as-built/who", 0],
      ["tab/as-built/consequences", 0],
      ["tab/as-built/how-built", 0],
      ["how-built/lines", 0],
      ["tab/tests/by-row", 0],
      ["tab/tests/added", 0],
      ["tab/tests/amended", 0],
      ["tab/tests/relevant", 0],
      ["tab/tests/other", 0],
      ["tab/landing-order", 0],
      ["context", 0],
    ]);
    for (const { key, expected } of BOARDS) {
      const found = objectsOf(readContractJson(expected)).filter((object) => displays.has(textIn(object, "key")));
      for (const display of found) {
        const name = textIn(display, "key");
        displays.set(name, (displays.get(name) ?? 0) + 1);
        const isApart = (/** @type {Held} */ object) =>
          isLegend(object) ||
          FROM_DATA.test(textIn(object, "key")) ||
          (object !== display && displays.has(textIn(object, "key")));
        const drawn = objectsOf(display, isApart).filter(({ kind }) => kind !== undefined);
        const entries = objectsOf(display, (object) => object !== display && displays.has(textIn(object, "key")))
          .filter(isLegend)
          .flatMap(({ children }) => /** @type {readonly Held[]} */ (children));
        assert.deepEqual(onceEach(entries.flatMap(explainedBy)), onceEach(drawn.flatMap(looksOf)), `${key}, ${name}`);
      }
    }
    // How it was built, and the lines by folder in it, stand on the twelve boards of an issue; By Row on the seven
    // that record a class linked to a Row; Landing Order on the six boards of a tracking issue; the Context on every
    // board.
    assert.deepEqual([...displays.values()], [18, 18, 18, 18, 18, 18, 12, 12, 7, 18, 18, 18, 18, 6, 18]);
  });

  it("has an entry of the inspector for each key it chooses, and chooses each entry", () => {
    for (const { key, expected } of BOARDS) {
      const document = /** @type {Held} */ (/** @type {unknown} */ (readContractJson(expected)));
      const { footer, header, inspector, tabs } = document;
      const chosen = objectsOf([header, tabs, inspector, footer])
        .filter(({ kind }) => kind === "select")
        .flatMap(({ keys }) => /** @type {readonly string[]} */ (keys));
      const subjects = /** @type {readonly Held[]} */ (inspector ?? []).map((entry) => textIn(entry, "subject"));
      assert.deepEqual(onceEach(chosen), [...subjects].sort(), key);
    }
  });

  it("has the Tabs of each board, and the sub-Tabs of As built and Tests, in their order", () => {
    assert.deepEqual(
      TABS.map(([folder]) => `${folder}/plan.json`),
      BOARDS.map(({ key }) => key),
    );
    for (const [folder, after, built, tests] of TABS) {
      const { footer, tabs } = madeOf(folder);
      assert.deepEqual(
        tabsIn(/** @type {readonly Held[]} */ (tabs)),
        tabsNamed(["Design, Timeline, Decisions, As built, Tests", ...(after === "" ? [] : [after])].join(", ")),
        folder,
      );
      // Each Tab whose key begins as a Tab's does, in the document's order: a sub-Tab stands in its Tab.
      const all = tabsIn(objectsOf(tabs)).filter((tab) => tab.startsWith("tab/"));
      assert.deepEqual(
        all,
        tabsNamed(
          [`Design, Timeline, Decisions, As built, ${built}, Tests, ${tests}`, ...(after === "" ? [] : [after])].join(
            ", ",
          ),
        ),
        folder,
      );
      const [first] = /** @type {readonly Held[]} */ (footer);
      assert.deepEqual([first?.["kind"], first?.["key"]], ["Panel", "context"], folder);
    }
  });

  it("shows each case that real boards brought", () => {
    const made = new Map([BOOKS, PARTS].map((folder) => [folder, objectsOf(madeOf(folder))]));
    for (const { board, at, says, begins, tone, state, without, absent } of REAL_CASES) {
      const found = (made.get(board) ?? []).filter((object) => object["key"] === at);
      if (absent) {
        assert.deepEqual(found, [], at);
        continue;
      }
      assert.equal(found.length, 1, at);
      const [element] = /** @type {readonly [Held]} */ (/** @type {unknown} */ (found));
      const words = wordsOf(element);
      if (says !== undefined) {
        assert.equal(words, says, at);
      }
      if (begins !== undefined) {
        assert.ok(words.startsWith(begins), at);
      }
      if (tone !== undefined) {
        assert.equal(element["tone"], tone, at);
      }
      if (state !== undefined) {
        assert.equal(element["state"], state, at);
      }
      if (without !== undefined) {
        assert.ok(!words.includes(without), at);
      }
    }
  });
});
