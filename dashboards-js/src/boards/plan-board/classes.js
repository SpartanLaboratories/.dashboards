// What an issue's board derives of its test classes once, for the displays that read them: the test sets in the order
// they are drawn; each class with its set, its short name and its folder, how its latest run ended, what it is known
// by and the Rows it is linked to; the worst result of several; and every other test counted by module and by set. On
// a tracking board the classes are its units', in the order of the Rows. Of the classes of one identity the first
// stands. Every function here is pure.
import { known, namesOf } from "../looks.js";
import { keyPart } from "../parts.js";
import { eachOnce } from "./standing.js";
import { TEST_RESULTS } from "./states.js";

/** @import { Tone } from "../../elements/types.js" */
/** @import * as Model from "./types.js" */

//region The test sets
/**
 * The test sets, in the order they are drawn, each with its older code, its words and its tone; and none, for a class
 * of no test set.
 * @type {Readonly<Record<Model.TestSetName, { readonly code?: string; readonly words: string; readonly tone: Tone }>>}
 */
export const TEST_SETS = Object.freeze({
  gating: Object.freeze({ code: "1", words: "gating", tone: "test-set-gating" }),
  component: Object.freeze({ code: "2", words: "component", tone: "test-set-component" }),
  integration: Object.freeze({ code: "3", words: "integration", tone: "test-set-integration" }),
  deterministic: Object.freeze({ code: "4a", words: "deterministic", tone: "test-set-deterministic" }),
  e2e: Object.freeze({ code: "4b", words: "e2e", tone: "test-set-e2e" }),
  nonfunctional: Object.freeze({ code: "4c", words: "nonfunctional", tone: "test-set-nonfunctional" }),
  uat: Object.freeze({ code: "5", words: "uat", tone: "test-set-uat" }),
  none: Object.freeze({ words: "no test set", tone: "neutral" }),
});

/** The names of the test sets and none, in their order. */
const SET_NAMES = namesOf(TEST_SETS);

/**
 * The test set a word names.
 * @param {string | undefined} name
 * @returns {Model.TestSetName | undefined}  undefined for none, which is no set's name, and for any other word
 */
function setNamed(name) {
  const set = known(TEST_SETS, name);
  return set === "none" ? undefined : set;
}

/**
 * The test set an older code stands for.
 * @param {string | undefined} code
 * @returns {Model.TestSetName | undefined}
 */
function setOfCode(code) {
  return code === undefined ? undefined : SET_NAMES.find((name) => TEST_SETS[name].code === code);
}

// A folder testing with a test set's name below it, in a path or in a qualified name: testing, after the start, a
// point, a slash or a backslash; one of those three; the name of one of the seven sets; then one of the three or the
// end. The names are the table's, so the expression is put together from them.
const SET_FOLDER = new RegExp(
  //language=RegExp
  String.raw`(?:^|[./\\])testing[./\\](${SET_NAMES.filter((name) => name !== "none").join("|")})(?:[./\\]|$)`,
  "u",
);

/**
 * A class's test set: its testSet where that is a set's name; else its older code where it is one; else the set its
 * path names, or its name where it has no path, by the folder testing/<set>/; else none.
 * @param {Model.TestClass} item
 * @returns {Model.TestSetName}
 */
export function setOf(item) {
  const [, folder] = SET_FOLDER.exec(item.path ?? item.name) ?? [];
  return setNamed(item.testSet) ?? setOfCode(item.testLevel) ?? setNamed(folder) ?? "none";
}
//endregion

//region A class's names
// A name that ends as a file of code does: a point, then one of the endings of JavaScript and TypeScript, Kotlin,
// Java, Python, shell, PowerShell, Ruby, Go and Rust.
//language=RegExp
const FILE_NAME = /\.(?:[cm]?[jt]sx?|kts?|java|py|sh|ps1|rb|go|rs)$/u;
// A character of white space.
//language=RegExp
const WHITE_SPACE = /\s/u;
// A name of one word with no package: no white space and no point.
//language=RegExp
const ONE_WORD = /^[^\s.]+$/u;
// A name that begins with a small letter and holds no white space, as a qualified name does.
//language=RegExp
const QUALIFIED = /^[a-z]\S*$/u;

/**
 * Whether a name is a file's.
 * @param {string} name
 * @returns {boolean}
 */
function isFile(name) {
  return FILE_NAME.test(name) && !WHITE_SPACE.test(name);
}

/**
 * What a class is known by within its list: its segments joined by '/', each as a key holds free text. On a tracking
 * board its unit's Row id; its module, empty for none; its name; and what tells it from another of that name, empty
 * where nothing does: for a file's name its path, else its test set; for a name of one word with no package its test
 * set, else its older code. Every identity of a board has as many segments as any other, so none begins another.
 * @param {Model.TestClass} item
 * @param {Model.Row | undefined} unit  the Row of its unit, on a tracking board
 * @returns {string}
 */
function identityOf(item, unit) {
  const { module = "", name, path, testLevel, testSet } = item;
  const oneWord = ONE_WORD.test(name) ? (testSet ?? testLevel) : undefined;
  const apart = isFile(name) ? (path ?? testSet) : oneWord;
  return [...(unit === undefined ? [] : [unit.id]), module, name, apart ?? ""].map(keyPart).join("/");
}

/**
 * A class's short name and its folder: of a name that is a file's, what follows its last '/', its folder its path's
 * where the path is a file's too, else the name's own, where it has one; of a qualified one, what follows its last
 * point; else the name, with no folder.
 * @param {Model.TestClass} item
 * @returns {{ readonly short: string; readonly folder?: string }}
 */
function shortOf({ name, path }) {
  if (isFile(name)) {
    const from = path !== undefined && isFile(path) ? path : name;
    const cut = from.lastIndexOf("/");
    return { short: name.slice(name.lastIndexOf("/") + 1), ...(cut > 0 ? { folder: from.slice(0, cut) } : {}) };
  }
  const point = name.lastIndexOf(".");
  return QUALIFIED.test(name) && point > 0 && point < name.length - 1
    ? { short: name.slice(point + 1), folder: name.slice(0, point) }
    : { short: name };
}
//endregion

//region Results
/** The counts of a result, in the order they are worded, which is not the order they decide a result in. */
const COUNTS = Object.freeze(/** @type {const} */ (["passed", "failed", "skipped"]));

/**
 * How a class's latest run ended: its state where that is passed, failed, skipped or not-run; else by its counts,
 * failed where any failed, then passed, then skipped; else not run, and so with no result.
 * @param {Model.TestClass["result"]} result
 * @returns {Model.TestOutcome}
 */
export function outcomeOf(result) {
  const state = known(TEST_RESULTS, result?.state);
  if (state !== undefined && state !== "untouched") {
    return state;
  }
  /** @param {"passed" | "failed" | "skipped"} name */
  const over = (name) => (result?.[name] ?? 0) > 0;
  const counted = over("passed") ? "passed" : over("skipped") ? "skipped" : "not-run";
  return over("failed") ? "failed" : counted;
}

/**
 * How a class's latest run ended, in words: the result's word, and its counts over 0, which are left out where the one
 * count over 0 is the result's own, and for a class not run.
 * @param {Model.TestClass["result"]} result
 * @returns {string}
 */
export function outcomeWords(result) {
  const outcome = outcomeOf(result);
  const { word } = TEST_RESULTS[outcome];
  const over = COUNTS.filter((name) => (result?.[name] ?? 0) > 0);
  if (outcome === "not-run" || over.length === 0 || (over.length === 1 && over[0] === outcome)) {
    return word;
  }
  return `${word} · ${over.map((name) => `${result?.[name]} ${name}`).join(", ")}`;
}

/** The results, the worst first: a class with no result is worse than one skipped, since nothing says it was run. */
const WORST_FIRST = Object.freeze(/** @type {const} */ (["failed", "not-run", "skipped", "passed"]));

/**
 * The worst result of several classes: failed, not run, skipped, passed, the first that one of them has.
 * @param {readonly Model.Classed[]} classes
 * @returns {Model.TestOutcome}  not-run for none
 */
export function worstOf(classes) {
  return WORST_FIRST.find((outcome) => classes.some((one) => one.outcome === outcome)) ?? "not-run";
}

/**
 * How many tests some classes hold.
 * @param {readonly Model.Classed[]} classes
 * @returns {number | undefined}  undefined where none of them counts its tests
 */
export function testsIn(classes) {
  const counts = classes.flatMap(({ item }) => (item.tests === undefined ? [] : [item.tests]));
  return counts.length === 0 ? undefined : counts.reduce((sum, count) => sum + count, 0);
}
//endregion

//region The classes of a board
/** The lists of classes, in the order a class is looked for in them. */
const LISTS = Object.freeze(/** @type {const} */ (["added", "amended", "relevant"]));

/**
 * The test classes of a board. On an issue's board they are its own; on a tracking board its units', in the order of
 * the Rows, and the board's own are not drawn. A class is linked, on an issue's board, to the Rows of the board that
 * its rows name, each once; on a tracking board to its unit's Row, where it names any Row, since the ids it names are
 * those of the unit's own board.
 * @param {Model.PlanBoard} model
 * @returns {Model.Classes}  each list empty where no class is recorded
 */
export function classesOf(model) {
  const { rows, tests, tracking } = model;
  const ids = new Set(rows.map(({ id }) => id));
  /** @type {readonly { readonly tests: Model.Tests; readonly unit?: Model.Row }[]} */
  const sources = tracking
    ? rows.flatMap((unit) => (unit.unit?.tests === undefined ? [] : [{ tests: unit.unit.tests, unit }]))
    : [...(tests === undefined ? [] : [{ tests }])];
  /**
   * @param {typeof LISTS[number]} list
   * @returns {readonly Model.Classed[]}
   */
  const listed = (list) =>
    eachOnce(
      sources.flatMap(({ tests: held, unit }) =>
        held[list].map((item) => {
          const own = item.rows.length > 0 && unit !== undefined ? [unit.id] : [];
          const linked = unit === undefined ? [...new Set(item.rows.filter((id) => ids.has(id)))] : own;
          return Object.freeze({
            list,
            item,
            ...(unit === undefined ? {} : { unit }),
            set: setOf(item),
            ...shortOf(item),
            outcome: outcomeOf(item.result),
            identity: identityOf(item, unit),
            linked: Object.freeze(linked),
          });
        }),
      ),
      ({ identity }) => identity,
    );
  const [added = [], amended = [], relevant = []] = LISTS.map(listed);
  const each = eachOnce([...added, ...amended, ...relevant], ({ identity }) => identity);
  /** @type {Map<string, Model.Classed[]>} */
  const byRow = new Map();
  for (const one of each) {
    for (const id of one.linked) {
      byRow.set(id, [...(byRow.get(id) ?? []), one]);
    }
  }
  return Object.freeze({ added, amended, relevant, each, byRow });
}

/**
 * The classes linked to a Row, or to a unit.
 * @param {Model.Row} row
 * @param {Model.Classes} classes
 * @returns {readonly Model.Classed[]}  in the order of the classes, each once
 */
export function linkedTo(row, classes) {
  return classes.byRow.get(row.id) ?? [];
}
//endregion

//region Every other test
/**
 * Every other test of a board or of a unit, by module and by test set. A set is told by its name or by its older code,
 * the name's count standing alone where a module holds both; any other name counts under no test set, so that a
 * module's sets add up to its sum.
 * @param {Model.Tests | undefined} tests
 * @returns {readonly {
 *   readonly module: string;
 *   readonly sets: ReadonlyMap<Model.TestSetName, { readonly classes: number; readonly tests?: number }>;
 *   readonly all: number;
 * }[]}  the modules in the order of their names, each one's sets in the order they are drawn; all, its classes
 */
export function otherOf(tests) {
  return Object.freeze(
    (tests?.other ?? []).map(([module, entries]) => {
      /** @type {Map<Model.TestSetName, { readonly classes: number; readonly tests?: number }>} */
      const counted = new Map();
      for (const [name, { classes, tests: count }] of entries) {
        const byCode = setOfCode(name);
        if (setNamed(name) === undefined && byCode !== undefined && entries.some(([other]) => other === byCode)) {
          continue;
        }
        const set = setNamed(name) ?? byCode ?? "none";
        const held = counted.get(set);
        const sum = held?.tests === undefined && count === undefined ? undefined : (held?.tests ?? 0) + (count ?? 0);
        counted.set(
          set,
          Object.freeze({ classes: (held?.classes ?? 0) + classes, ...(sum === undefined ? {} : { tests: sum }) }),
        );
      }
      const sets = new Map(SET_NAMES.flatMap((set) => (counted.has(set) ? [[set, counted.get(set)]] : [])));
      const all = [...counted.values()].reduce((sum, { classes }) => sum + classes, 0);
      return Object.freeze({ module, sets: /** @type {typeof counted} */ (sets), all });
    }),
  );
}
//endregion
