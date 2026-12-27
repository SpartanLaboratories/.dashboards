// Holds the issue board's kind to the contract, on the fixture boards: the registry finds it for each board's data,
// makes the expected document of it and refuses data at fault; each expected document is valid and in the writer's
// form, the boards it opens are named by keys of the contract's form, the files it opens stand in the board's
// repository, and each key it chooses has its entry in the inspector; the expected documents together show every state
// the kind's tables hold; and the Legends of a display explain what it draws, and nothing else.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BLOCKED, BUILDS, HOLDS, LOCALITIES } from "../../../../src/boards/dependencies.js";
import { AS_BUILT } from "../../../../src/boards/looks.js";
import { planBoard } from "../../../../src/boards/plan-board/kind.js";
import {
  HEAD_STATES,
  OPTION_STATES,
  PLAN_STAGE_STATES,
  POINT_STATES,
  RESEARCH_STATES,
  REVIEW_RESULTS,
  RUN_KINDS,
  STAGE_STATES,
  STATUSES,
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
// What a Pill says besides its state's word: the review it is of; the branch it landed into, the time it lacks, or
// that it was chosen.
//language=RegExp
const BESIDE = /^Quality Review \d+ · | into .*$| · time not recorded$| · chosen$/gu;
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
  const isNext = objectsOf(element).some(({ kind, text }) => kind === "Tag" && text === "UP NEXT");
  const still = isNext ? "next" : "held";
  return marksIn(element).map((mark) => {
    switch (mark) {
      case "FullPulse accent":
        return isHead ? "column" : "active";
      case "Ring accent":
        return isHead ? "column-held" : still;
      case "Arrow accent":
        return "charging";
      default:
        return mark;
    }
  });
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
  switch (element["kind"]) {
    case "Pill": {
      // The words as the Legend has them: the state's alone, with a stand-in for the step and for the number.
      const word = text.replace(BESIDE, "").replace(AT_STEP, "run at <step>").replace("blocked by", "blocked by #n");
      looks.push(`${textIn(element, "glyph")} ${word}, ${tone}`);
      if (text.endsWith("time not recorded")) {
        looks.push("late");
      }
      break;
    }
    case "Tag": {
      const [, column] = KIND.exec(key) ?? [];
      if (column !== undefined) {
        looks.push(`${column}: ${text}`);
      } else if (text.startsWith("✎")) {
        looks.push(`${text}, ${tone}`);
      } else {
        // UP NEXT is explained with the Ring it stands with; an archived one, by the Legend of the systems, at the
        // board's end.
        assert.ok(["UP NEXT", "⊟ archived"].includes(text), `the Tag ${text}`);
      }
      break;
    }
    case "Card":
      looks.push(...(tone === "neutral" ? [] : [`Card ${tone}`]));
      break;
    case "Chip":
      looks.push(
        ...(text === "Now" ? ["now"] : []),
        // A section number read from its link alone.
        ...(text.startsWith("§") && text.endsWith("?") ? ["guessed"] : []),
      );
      break;
    case "Text":
      // The findings of a review that are counted begin with their number.
      looks.push(...(key.endsWith("/findings") && Number.parseInt(text, 10) >= 0 ? ["findings"] : []));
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

describe("src/boards/plan-board/kind.js, on the fixture boards", () => {
  it("is found by the registry for each board's data, and makes its expected document of it", () => {
    // As many as the contract's index names of this kind.
    assert.equal(BOARDS.length, 16);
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
    const isApart = (/** @type {Held} */ object) => isLegend(object) || FROM_DATA.test(textIn(object, "key"));
    for (const { key, expected } of BOARDS) {
      const displays = objectsOf(readContractJson(expected)).filter((object) =>
        ["wip", "tab/design"].includes(textIn(object, "key")),
      );
      assert.equal(displays.length, 2, key);
      for (const display of displays) {
        const drawn = objectsOf(display, isApart).filter(({ kind }) => kind !== undefined);
        const entries = objectsOf(display)
          .filter(isLegend)
          .flatMap(({ children }) => /** @type {readonly Held[]} */ (children));
        assert.deepEqual(
          onceEach(entries.flatMap(explainedBy)),
          onceEach(drawn.flatMap(looksOf)),
          `${key}, ${textIn(display, "key")}`,
        );
      }
    }
  });

  it("has an entry of the inspector for each key it chooses, and chooses each entry", () => {
    for (const { key, expected } of BOARDS) {
      const document = /** @type {Held} */ (/** @type {unknown} */ (readContractJson(expected)));
      const { header, inspector, tabs } = document;
      const chosen = objectsOf([header, tabs, inspector])
        .filter(({ kind }) => kind === "select")
        .flatMap(({ keys }) => /** @type {readonly string[]} */ (keys));
      const subjects = /** @type {readonly Held[]} */ (inspector ?? []).map((entry) => textIn(entry, "subject"));
      assert.deepEqual(onceEach(chosen), [...subjects].sort(), key);
    }
  });
});
