// The Tab Tests of an issue's board: the test classes by what the change did to them, added, amended and relevant,
// each list by test set with a Card for each class; every other test counted by module and by set; and, where a class
// is recorded, each Row against the test sets of the classes linked to it. On a tracking issue's board the classes are
// its units', and a unit stands where a Row does. And the inspector's entries of a class and of a Row's classes of one
// set, and a Row's classes in its entry. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Card, Cell, CodeLabel, Disclosure, Group, Label, Row, Tab, Text } from "../../elements/elements.js";
import { namesOf, pillOf } from "../looks.js";
import { passName } from "../names.js";
import {
  captionOf,
  cellOf,
  factGroup,
  headed,
  issueChip,
  keyPart,
  kept,
  lineOf,
  momentText,
  proseGroup,
  titleWords,
} from "../parts.js";
import { systemOf, systemTone } from "../systems.js";
import { counted, joined } from "../words.js";
import { TEST_SETS, linkedTo, otherOf, outcomeWords, testsIn, worstOf } from "./classes.js";
import { disclosed, rowName } from "./entry-parts.js";
import { legendsOf } from "./legends.js";
import { classKey, linkedKey, rowKey } from "./references.js";
import { numberedName, unitChoice } from "./row-parts.js";
import { groupsOf } from "./standing.js";
import { TEST_RESULTS } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {"added" | "amended" | "relevant"} List  a list of classes */

/** The lists of classes, in the order of their Tabs, each with its word. */
const LISTS = Object.freeze(/** @type {const} */ ({ added: "Added", amended: "Amended", relevant: "Relevant" }));
/** The test sets and none, in the order they are drawn. */
const SETS = namesOf(TEST_SETS);
/** The results of a class's latest run, in the table's order. */
const RESULTS = namesOf(TEST_RESULTS);

//region Words and choices
/**
 * A count of classes.
 * @param {number} count
 * @returns {string}
 */
function classesWords(count) {
  return counted(count, "class", "classes");
}

/**
 * A count of tests.
 * @param {number} count
 * @returns {string}
 */
function testsWords(count) {
  return counted(count, "test");
}

/**
 * How many classes some hold, and how many tests where one of them counts its own.
 * @param {readonly Model.Classed[]} classes
 * @returns {string}
 */
function sizeWords(classes) {
  const tests = testsIn(classes);
  return joined([classesWords(classes.length), tests === undefined ? undefined : testsWords(tests)]);
}

/**
 * Whether a board's run is over: it has landed or was stopped.
 * @param {Model.Board} board
 * @returns {boolean}
 */
function isOver({ standing }) {
  return standing.landed || standing.stopped;
}

/**
 * The units of a board, in the order of its Rows.
 * @param {Model.Board} board
 * @returns {readonly Model.Row[]}
 */
function unitsOf({ model }) {
  return model.rows.filter(({ unit }) => unit !== undefined);
}

/**
 * A class's short name, which chooses it.
 * @param {string} key
 * @param {Model.Classed} classed
 * @returns {Types.TextElement}
 */
function className(key, { identity, list, short }) {
  const subject = classKey(list, identity);
  return Text({ key, subject, action: select({ keys: [subject] }), text: short });
}

/**
 * The Pill of how a class's latest run ended.
 * @param {string} key
 * @param {Model.Classed} classed
 * @param {boolean} [counts]  whether it says the run's counts too
 * @returns {Types.PillElement}
 */
function resultPill(key, { item, outcome }, counts = false) {
  const look = TEST_RESULTS[outcome];
  return pillOf(key, look, counts ? outcomeWords(item.result) : look.word);
}

/**
 * The Legends of one Tab of Tests.
 * @param {string} key  the key the Tab's displays stand below
 * @param {readonly Types.BoardElement[]} drawn
 * @param {readonly string[]} names
 * @param {Model.Board} board
 * @param {readonly (string | undefined)[]} [systems]
 * @returns {readonly Types.LegendElement[]}
 */
function legendsIn(key, drawn, names, board, systems = []) {
  return legendsOf(`${key}/legend`, drawn, names, { board, waitsOn: [], holds: [], systems, display: "tests" });
}
//endregion

//region Where a list is empty
/** What stands for an empty list of an issue's board whose run goes on. */
const NOT_YET = Object.freeze({
  added:
    "No test class added on the branch yet: Added grows with each implementation stage, from the branch's diff " +
    "against its base.",
  amended:
    "No existing test class changed on the branch yet: Amended grows with each implementation stage, from the same " +
    "diff.",
  relevant: "Nothing recorded yet: Relevant arrives with each review, the tests it ran beyond Added and Amended.",
  other: "Not counted yet: every other test, per module and test set, is counted with the review.",
});

/**
 * What stands where a list is empty, by whether the run goes on, whose board it is, and whether it records tests:
 * whether its tests block stands, and not whether a list of it does.
 * @param {keyof typeof NOT_YET} list
 * @param {Model.Board} board
 * @returns {string}
 */
function noneWords(list, board) {
  const { tests, tracking } = board.model;
  if (!isOver(board)) {
    return tracking ? "None recorded on its units' boards yet." : NOT_YET[list];
  }
  if (tracking) {
    return "None recorded on its units' boards.";
  }
  return tests === undefined ? "No tests recorded on this board." : "None recorded for this change.";
}
//endregion

//region The units of a tracking board
/**
 * What a list of a tracking issue's board opens with: a line for each unit that records tests, with what the list
 * says of it, and one line that names the units that record none.
 * @param {string} key  the list's
 * @param {Model.Board} board
 * @param {(key: string, unit: Model.Row) => readonly (Types.BoardElement | undefined)[]} said  what the list says of
 *   a unit, below its line's key
 * @returns {Types.GroupElement | undefined}  undefined on an issue's board, and with no unit
 */
function unitsPart(key, board, said) {
  const units = unitsOf(board);
  if (!board.model.tracking || units.length === 0) {
    return undefined;
  }
  const { place } = board;
  /** @param {string} at @param {Model.Row} row */
  const chipOf = (at, row) => {
    const { issue, repo } = row.unit?.named ?? {};
    return issue === undefined ? undefined : issueChip(at, issue, repo, place);
  };
  /** @param {string} at @param {Model.Row} row */
  const named = (at, row) => {
    const subject = rowKey(row, place);
    return Text({ key: at, subject, action: select({ keys: [subject] }), text: titleWords(row.name) ?? row.id });
  };
  const recording = units.filter(({ unit }) => unit?.tests !== undefined);
  const others = units.filter(({ unit }) => unit?.tests === undefined);
  const rest = `${key}/units/rest`;
  return Group({
    key: `${key}/units`,
    children: kept([
      ...recording.map((row) => {
        const at = `${key}/units/unit/${row.id}`;
        const n = row.unit?.n;
        return lineOf(at, [
          n === undefined ? undefined : Text({ key: `${at}/number`, text: `${n}.` }),
          chipOf(`${at}/issue`, row),
          named(`${at}/name`, row),
          ...said(at, row),
        ]);
      }),
      others.length === 0
        ? undefined
        : lineOf(rest, [
            Text({
              key: `${rest}/words`,
              text: recording.length === 0 ? "No unit records any tests yet:" : "The other units record no tests yet:",
            }),
            ...others.map((row) => chipOf(`${rest}/unit/${row.id}`, row) ?? named(`${rest}/unit/${row.id}`, row)),
          ]),
    ]),
  });
}
//endregion

//region Added, Amended and Relevant
/**
 * The Rows a class verifies, as one line: a Row of the board by its name, which chooses it, and an id no Row has as it
 * is; on a tracking issue's board the name its unit's board has for the id, else the id, and that they are on that
 * board.
 * @param {string} key
 * @param {Model.Classed} classed
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}  undefined for a class that names no Row
 */
function verifiedLine(key, { item, unit }, board) {
  const ids = [...new Set(item.rows)];
  if (ids.length === 0) {
    return undefined;
  }
  const names = new Map(unit?.unit?.tests?.rowNames ?? []);
  return lineOf(key, [
    Text({ key: `${key}/words`, text: "verifies" }),
    ...ids.map((id) => {
      const at = `${key}/row/${keyPart(id)}`;
      const row = unit === undefined ? board.model.rows.find((one) => one.id === id) : undefined;
      if (row !== undefined) {
        return rowName(at, row, board);
      }
      return Text({ key: at, text: unit === undefined ? id : (titleWords(names.get(id)) ?? id) });
    }),
    unit === undefined ? undefined : Text({ key: `${key}/there`, text: "on its board" }),
  ]);
}

/**
 * What a class is, in one line: its module, how many tests it holds, the stage that wrote it and the review that ran
 * it last.
 * @param {Model.TestClass} item
 * @returns {string}
 */
function factsWords({ module, result, stage, tests }) {
  return joined([
    module,
    tests === undefined ? "tests not counted" : testsWords(tests),
    stage === undefined ? undefined : `stage ${stage}`,
    result?.pass === undefined ? undefined : passName(result.pass),
  ]);
}

/**
 * The Card of a class, which chooses it: how its latest run ended, where it stands, what it is, what its result
 * notes, the Rows it verifies and, on a tracking issue's board, its unit.
 * @param {Model.Classed} classed
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function classCard(classed, board) {
  const { identity, item, list, set, unit } = classed;
  const key = `tests/${list}/class/${identity}`;
  const subject = classKey(list, identity);
  return Card({
    key,
    tone: TEST_SETS[set].tone,
    subject,
    action: select({ keys: [subject] }),
    text: classed.short,
    children: kept([
      resultPill(`${key}/result`, classed, true),
      captionOf(`${key}/folder`, classed.folder),
      captionOf(`${key}/facts`, factsWords(item)),
      proseGroup(`${key}/note`, item.result?.note, board.place),
      verifiedLine(`${key}/rows`, classed, board),
      unit === undefined
        ? undefined
        : lineOf(`${key}/unit`, [
            Text({ key: `${key}/unit/words`, text: "unit" }),
            unitChoice(`${key}/unit/name`, unit, board),
          ]),
    ]),
  });
}

/**
 * The Tab of one list of classes: on a tracking issue's board its units first, then each test set that has a class,
 * with its Cards in the data's order; or why the list is empty.
 * @param {List} list
 * @param {Model.Board} board
 * @returns {Types.TabElement}
 */
function listTab(list, board) {
  const classes = board.classes[list];
  const key = `tests/${list}`;
  /** @param {string} at @param {Model.Row} row */
  const said = (at, row) => {
    const own = classes.filter(({ unit }) => unit === row);
    return [
      Text({ key: `${at}/count`, text: classesWords(own.length) }),
      ...RESULTS.flatMap((result) => {
        const count = own.filter(({ outcome }) => outcome === result).length;
        const look = TEST_RESULTS[result];
        return count === 0 ? [] : [pillOf(`${at}/result/${result}`, look, `${count} ${look.word}`)];
      }),
    ];
  };
  const drawn = kept([
    unitsPart(key, board, said),
    ...SETS.flatMap((set) => {
      const held = classes.filter((one) => one.set === set);
      const at = `${key}/set/${set}`;
      return held.length === 0
        ? []
        : [
            Group({
              key: at,
              children: [
                Text({ key: `${at}/head`, text: joined([TEST_SETS[set].words, sizeWords(held)]), role: "heading" }),
                ...held.map((one) => classCard(one, board)),
              ],
            }),
          ];
    }),
    classes.length === 0 ? Text({ key: `${key}/none`, text: noneWords(list, board) }) : undefined,
  ]);
  return Tab({
    key: `tab/tests/${list}`,
    text: `${LISTS[list]} ${classes.length}`,
    children: [...drawn, ...legendsIn(key, drawn, ["sets", "results"], board)],
  });
}
//endregion

//region Every other test
/**
 * The Tab of every other test: by module, a Cell for each test set the module counts and one for their sum; on a
 * tracking issue's board unit by unit, under the unit's name. A test that is counted only is never run for the
 * change, which a Pill says; where nothing is counted a sentence stands in the Pill's place.
 * @param {Model.Board} board
 * @returns {Types.TabElement}
 */
function otherTab(board) {
  const { model } = board;
  const key = "tests/other";
  /** @type {readonly { readonly modules: ReturnType<typeof otherOf>; readonly unit?: Model.Row }[]} */
  const sources = model.tracking
    ? unitsOf(board).flatMap((unit) =>
        unit.unit?.tests === undefined ? [] : [{ modules: otherOf(unit.unit.tests), unit }],
      )
    : [{ modules: otherOf(model.tests) }];
  /** @param {ReturnType<typeof otherOf>} modules */
  const sumOf = (modules) => modules.reduce((sum, { all }) => sum + all, 0);
  const every = sources.flatMap(({ modules }) => modules);
  /** @param {string} at @param {Model.Row} row */
  const said = (at, row) => {
    const modules = sources.find(({ unit }) => unit === row)?.modules ?? [];
    const words = modules.length === 0 ? "not counted yet" : counted(sumOf(modules), "other class", "other classes");
    return [Text({ key: `${at}/count`, text: words })];
  };
  const drawn = kept([
    unitsPart(key, board, said),
    ...sources.flatMap(({ modules, unit }) => {
      const base = unit === undefined ? key : `${key}/unit/${unit.id}`;
      return [
        ...(unit === undefined || modules.length === 0 ? [] : [unitChoice(`${base}/name`, unit, board)]),
        ...modules.map(({ all, module, sets }) => {
          const at = `${base}/module/${keyPart(module)}`;
          return Row({
            key: at,
            text: module,
            children: kept([
              ...SETS.map((set) => {
                const held = sets.get(set);
                const { tone, words } = TEST_SETS[set];
                const tests = held?.tests === undefined ? "" : ` (${testsWords(held.tests)})`;
                return held === undefined
                  ? undefined
                  : Cell({
                      key: `${at}/set/${set}`,
                      tone,
                      text: words,
                      children: [Text({ key: `${at}/set/${set}/count`, text: `${held.classes}${tests}` })],
                    });
              }),
              cellOf(`${at}/all`, "All", [Text({ key: `${at}/all/count`, text: String(all) })]),
            ]),
          });
        }),
      ];
    }),
    every.length === 0
      ? Text({ key: `${key}/none`, text: noneWords("other", board) })
      : pillOf(`${key}/untouched`, TEST_RESULTS.untouched),
  ]);
  return Tab({
    key: "tab/tests/other",
    text: `Other ${sumOf(every)}`,
    children: [...drawn, ...legendsIn(key, drawn, ["sets", "results"], board)],
  });
}
//endregion

//region By Row
/**
 * The Rows that By Row draws: an issue's Rows, a tracking issue's units, by their groups.
 * @param {Model.Board} board
 * @returns {readonly (readonly [string | undefined, readonly Model.Row[]])[]}  without a group that holds none
 */
function rowGroups({ model }) {
  return groupsOf(model).flatMap(([name, rows]) => {
    const held = model.tracking ? rows.filter(({ unit }) => unit !== undefined) : rows;
    return held.length === 0 ? [] : [/** @type {const} */ ([name, held])];
  });
}

/**
 * The classes linked to a Row, by test set.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {readonly (readonly [Model.TestSetName, readonly Model.Classed[]])[]}  the sets that have one, in their
 *   order
 */
function setsOf(row, { classes }) {
  const own = linkedTo(row, classes);
  return SETS.flatMap((set) => {
    const held = own.filter((one) => one.set === set);
    return held.length === 0 ? [] : [/** @type {const} */ ([set, held])];
  });
}

/**
 * A Row against the test sets of the classes linked to it: a Cell for each set one of them has, which chooses the
 * Row's classes of that set, with the worst latest result among them; and last how many are linked, or that none is,
 * or, for a unit whose board records no tests, that none is recorded.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.RowElement}
 */
function linkedRow(row, board) {
  const { classes, model, place } = board;
  const key = `tests/by-row/row/${row.id}`;
  const subject = rowKey(row, place);
  const own = linkedTo(row, classes);
  const none = row.unit !== undefined && row.unit.tests === undefined ? "no tests recorded" : "none linked";
  return Row({
    key,
    tone: systemTone(systemOf(model, row.system)),
    subject,
    action: select({ keys: [subject] }),
    text: numberedName(row),
    children: kept([
      ...setsOf(row, board).map(([set, held]) => {
        const at = `${key}/set/${set}`;
        const chosen = linkedKey(row, set);
        return Cell({
          key: at,
          tone: TEST_SETS[set].tone,
          subject: chosen,
          action: select({ keys: [chosen] }),
          text: TEST_SETS[set].words,
          children: [
            pillOf(`${at}/worst`, TEST_RESULTS[worstOf(held)]),
            Text({ key: `${at}/count`, text: sizeWords(held) }),
          ],
        });
      }),
      cellOf(`${key}/end`, "Linked", [
        Text({ key: `${key}/end/words`, text: own.length === 0 ? none : classesWords(own.length) }),
      ]),
    ]),
  });
}

/**
 * The classes linked to no Row, as a list that opens: a line for each, its name choosing it, with its set, its unit on
 * a tracking issue's board, and the Rows it names that the board does not have.
 * @param {string} key
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement | undefined}  undefined where every class is linked
 */
function unlinkedPart(key, board) {
  const { classes, model } = board;
  const unlinked = classes.each.filter(({ linked }) => linked.length === 0);
  if (unlinked.length === 0) {
    return undefined;
  }
  const ids = new Set(model.rows.map(({ id }) => id));
  return Disclosure({
    key,
    text: `${classesWords(unlinked.length)} linked to no Row`,
    children: kept(
      unlinked.map((classed) => {
        const at = `${key}/${classed.identity}`;
        const { item, set, unit } = classed;
        const away = unit === undefined ? [...new Set(item.rows.filter((id) => !ids.has(id)))] : [];
        return lineOf(at, [
          className(`${at}/name`, classed),
          captionOf(`${at}/set`, TEST_SETS[set].words),
          unit === undefined ? undefined : unitChoice(`${at}/unit`, unit, board),
          captionOf(`${at}/away`, away.length === 0 ? undefined : `names ${away.join(", ")}, not a Row of this board`),
        ]);
      }),
    ),
  });
}

/**
 * The Tab By Row: each Row, or each unit, against the test sets of the classes linked to it, the classes linked to no
 * Row, and how many of the classes are linked, and of the units, or of the Rows of the group Code where there are any.
 * Where no class is linked a sentence stands in place of the Rows.
 * @param {Model.Board} board
 * @returns {Types.TabElement | undefined}  undefined where no class is recorded
 */
function byRowTab(board) {
  const { classes, model } = board;
  const { each } = classes;
  if (each.length === 0) {
    return undefined;
  }
  const { tracking } = model;
  const key = "tests/by-row";
  const linked = each.filter((one) => one.linked.length > 0);
  const groups = rowGroups(board);
  // On an issue's board the Rows of the group Code alone are counted: a class tests code, so a Row of another group
  // has no class to be linked to.
  const scope = tracking ? unitsOf(board) : model.rows.filter(({ group }) => group === "Code");
  const reached = scope.filter((row) => linkedTo(row, classes).length > 0).length;
  const none = tracking
    ? "No class recorded on the units' boards names one of their Rows, so no unit has a linked class."
    : "This board records no class linked to a Row, so every Row reads none linked.";
  const rows =
    linked.length === 0
      ? [Text({ key: `${key}/none`, text: none })]
      : groups.flatMap(([name, held]) => [
          ...(name === undefined ? [] : [Text({ key: `${key}/group/${keyPart(name)}`, text: name, role: "heading" })]),
          ...held.map((row) => linkedRow(row, board)),
        ]);
  const drawn = kept([
    Text({
      key: `${key}/lede`,
      text: tracking
        ? "Each unit against the test sets of its classes linked to a Row."
        : "Each Row against the test sets of the classes linked to it.",
    }),
    ...rows,
    unlinkedPart(`${key}/unlinked`, board),
    lineOf(`${key}/facts`, [
      Text({
        key: `${key}/facts/classes`,
        text: `${classesWords(each.length)} recorded · ${linked.length} linked to a Row`,
      }),
      scope.length === 0
        ? undefined
        : Text({
            key: `${key}/facts/rows`,
            text: `${tracking ? "Units" : "Code Rows"} with a linked class: ${reached} of ${scope.length}`,
          }),
    ]),
  ]);
  const systems = linked.length === 0 ? [] : groups.flatMap(([, held]) => held.map(({ system }) => system));
  return Tab({
    key: "tab/tests/by-row",
    text: "By Row",
    children: [...drawn, ...legendsIn(key, drawn, ["systems", "sets", "results", "linked"], board, systems)],
  });
}
//endregion

//region The Tab
/**
 * The Tab Tests: By Row, where a class is recorded, then Added, Amended, Relevant and Other, each with how many
 * classes it holds.
 * @param {Model.Board} board
 * @returns {Types.TabElement}
 */
export function testsTab(board) {
  return Tab({
    key: "tab/tests",
    text: "Tests",
    children: [
      Text({
        key: "tests/lede",
        text: board.model.tracking
          ? "Every unit's tests, summed."
          : "What the change adds, amends and runs, by test set.",
      }),
      Group({
        key: "tests/lists",
        children: kept([byRowTab(board), ...namesOf(LISTS).map((list) => listTab(list, board)), otherTab(board)]),
      }),
    ],
  });
}
//endregion

//region The inspector's entries
/**
 * The inspector's entries of the classes, list by list: a class's name in full, its list, its set and how its latest
 * run ended, where it stands, how many tests it holds, its latest result with the review and the moment, what the
 * result notes, the Rows it verifies, the stage that wrote it and its unit.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}
 */
export function classEntries(board) {
  return namesOf(LISTS).flatMap((list) =>
    board.classes[list].map((classed) => {
      const { identity, item, set, unit } = classed;
      const { result } = item;
      const key = `about/test/${list}/${identity}`;
      /** @param {string} name @param {string | undefined} text */
      const codeFact = (name, text) =>
        text === undefined
          ? undefined
          : factGroup(`${key}/${name}`, name, [CodeLabel({ key: `${key}/${name}/code`, text })]);
      return Object.freeze({
        subject: classKey(list, identity),
        text: classed.short,
        children: Object.freeze(
          kept([
            CodeLabel({ key: `${key}/name`, text: item.name }),
            lineOf(`${key}/line`, [
              captionOf(`${key}/line/list`, LISTS[list]),
              Label({ key: `${key}/line/set`, tone: TEST_SETS[set].tone, text: TEST_SETS[set].words }),
              resultPill(`${key}/line/result`, classed),
            ]),
            codeFact("path", item.path),
            codeFact("module", item.module),
            factGroup(`${key}/tests`, "tests", [
              Text({ key: `${key}/tests/count`, text: item.tests === undefined ? "not counted" : `${item.tests}` }),
            ]),
            factGroup(`${key}/latest`, "latest result", [
              Text({ key: `${key}/latest/words`, text: outcomeWords(result) }),
              result?.pass === undefined
                ? undefined
                : Text({ key: `${key}/latest/review`, text: passName(result.pass) }),
              result?.at === undefined ? undefined : momentText(`${key}/latest/at`, result.at),
            ]),
            proseGroup(`${key}/note`, result?.note, board.place),
            headed(`${key}/rows`, "Board Rows it verifies", [verifiedLine(`${key}/rows/line`, classed, board)]),
            item.stage === undefined
              ? undefined
              : factGroup(`${key}/stage`, "stage", [Text({ key: `${key}/stage/name`, text: item.stage })]),
            unit === undefined
              ? undefined
              : factGroup(`${key}/unit`, "unit", [unitChoice(`${key}/unit/name`, unit, board)]),
          ]),
        ),
      });
    }),
  );
}

/**
 * The line of a class among those linked to a Row: its name, which chooses it, and how its latest run ended.
 * @param {string} key
 * @param {Model.Classed} classed
 * @param {string} [facts]  what else the line says of it
 * @returns {Types.GroupElement | undefined}
 */
function classLine(key, classed, facts) {
  return lineOf(key, [
    className(`${key}/name`, classed),
    resultPill(`${key}/result`, classed),
    captionOf(`${key}/facts`, facts),
  ]);
}

/**
 * The inspector's entries of the Cells of By Row, Row by Row: the worst latest result of the classes of one test set
 * linked to a Row, how many they are and how many tests they hold, and each of them.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  none where no class is linked to a Row
 */
export function linkedEntries(board) {
  const { classes, model } = board;
  if (classes.byRow.size === 0) {
    return [];
  }
  const where = model.tracking ? "a Row of the unit's board" : "this Row";
  return rowGroups(board).flatMap(([, rows]) =>
    rows.flatMap((row) =>
      setsOf(row, board).map(([set, held]) => {
        const key = `about/tests/${row.id}/${set}`;
        const tests = testsIn(held);
        const inAll = tests === undefined ? "" : `, ${testsWords(tests)} in all`;
        return Object.freeze({
          subject: linkedKey(row, set),
          text: `${titleWords(row.name) ?? row.id} · ${TEST_SETS[set].words}`,
          children: Object.freeze(
            kept([
              pillOf(`${key}/worst`, TEST_RESULTS[worstOf(held)]),
              Text({
                key: `${key}/words`,
                text:
                  `${classesWords(held.length)} of this test set linked to ${where}${inAll}; the state above is ` +
                  "the worst latest result among them.",
              }),
              ...held.map((classed) => {
                const { module, tests: own } = classed.item;
                const facts = joined([own === undefined ? "tests not counted" : testsWords(own), module]);
                return classLine(`${key}/class/${classed.identity}`, classed, facts);
              }),
            ]),
          ),
        });
      }),
    ),
  );
}
//endregion

//region A Row's classes
/**
 * A Row's test classes, in its entry on a board that records a class: under each test set that has one, a line for
 * each class linked to the Row, which chooses the class; with none, that no class names it.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement | undefined}  undefined on a board that records no class
 */
export function rowClassesPart(key, row, board) {
  const { classes } = board;
  if (classes.each.length === 0) {
    return undefined;
  }
  const own = linkedTo(row, classes);
  return disclosed(
    key,
    `Its test classes · ${own.length}`,
    own.length === 0
      ? [Text({ key: `${key}/none`, text: "No test class names this Row." })]
      : setsOf(row, board).map(([set, held]) =>
          headed(
            `${key}/set/${set}`,
            TEST_SETS[set].words,
            held.map((classed) => classLine(`${key}/set/${set}/class/${classed.identity}`, classed)),
          ),
        ),
  );
}
//endregion
