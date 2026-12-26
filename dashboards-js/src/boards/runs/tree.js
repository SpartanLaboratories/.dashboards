// The runs of one repository as a tree: every issue under the one it is part of, in landing order, each with its Row,
// its units as a StepBar and what stands below it in a Disclosure, and the Legends of what the tree drew. Every key
// begins with the prefix of the place the tree stands in, so that one board can hold the trees of several repositories.
// Every function here is pure.
import { Disclosure, Group, StepBar, Text } from "../../elements/elements.js";
import { FullPulse, Ring } from "../../elements/marks.js";
import { boxEntry, captionOf, kept, legendEntry, legendOf } from "../parts.js";
import { belowWords, inFlight, unitsOf } from "./forest.js";
import { bareRow, bareState, isNotStarted, issueRow, rowPill } from "./row.js";
import {
  BLOCKED,
  BUILDS,
  HOLDS,
  IMPACTS,
  IN_PLACE,
  LOCALITIES,
  ROW_STATES,
  VERDICTS,
  buildOf,
  holdOf,
  impactOf,
  inPlaceOf,
  localityOf,
  namesOf,
  reviewWords,
  reviewsShown,
  rowStatus,
  verdictOf,
} from "./states.js";

/** @import { BoardElement, GroupElement, Mark } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Forest, Node } from "./forest.js" */
/** @import { Look, Verdict } from "./states.js" */
/** @import { WorkBoard } from "./types.js" */

//region The tree
/**
 * What the tree draws of an issue: its Row, its StepBar and its Disclosure, the last two where they hold something.
 * @param {Node} node
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {readonly BoardElement[]}
 */
function branchOf(node, model, place) {
  const { row, identity, kids } = node;
  const key = `${place.prefix}${identity}`;
  const units = unitsOf(node, model);
  const steps = units.map((unit) => ({
    key: `${key}/units/${unit.identity}`,
    ...(unit.name === undefined ? {} : { text: unit.name }),
    status: unit.status,
  }));
  return kept([
    row === undefined ? bareRow(node, place) : issueRow({ ...node, row }, model, place),
    steps.length === 0 ? undefined : StepBar({ key: `${key}/units`, steps }),
    kids.length === 0
      ? undefined
      : Disclosure({
          key: `${key}/below`,
          text: belowWords(node),
          open: inFlight(node),
          children: kids.flatMap((kid) => branchOf(kid, model, place)),
        }),
  ]);
}

/**
 * The tree, a group's heading before the first of its Rows where the group has no issue.
 * @param {Forest} args  the repository's issue tree, which gives roots
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {readonly BoardElement[]}
 */
function treeOf({ roots }, model, place) {
  return roots.flatMap((root, index) => {
    const { heading } = root;
    // A heading stands once, before the first of the roots next to each other that have it.
    const starts = heading !== undefined && roots[index - 1]?.heading !== heading;
    const title =
      starts && heading.title !== undefined
        ? [Text({ key: `${place.prefix}group/${heading.key}`, text: heading.title, role: "heading" })]
        : [];
    return [...title, ...branchOf(root, model, place)];
  });
}
//endregion

//region Legends
/**
 * An entry of a Legend for a state: its look, and its glyph and its words, then what it means.
 * @param {string} key
 * @param {Look} look
 * @param {string} [meaning]  what follows the state's word and a comma
 * @param {string} [word]  the state's word where it is written otherwise than the table has it
 * @returns {GroupElement}
 */
function stateEntry(key, look, meaning, word = look.word) {
  const words = `${look.glyph} ${word}${meaning === undefined ? "" : `, ${meaning}`}`;
  return boxEntry(key, { tone: look.tone, planned: look.planned === true }, words);
}

/**
 * The Legend of the states a Pill of the tree shows.
 * @param {string} prefix  what the tree's keys begin with
 * @param {ReadonlySet<string>} drawn
 * @returns {BoardElement | undefined}
 */
function statesLegend(prefix, drawn) {
  const key = `${prefix}legend/states`;
  const into =
    "a unit merged into its tracking issue's branch, which reaches the default branch in one merge at the end";
  return legendOf(key, "States", [
    ...namesOf(ROW_STATES)
      .filter((state) => drawn.has(state))
      .map((state) => stateEntry(`${key}/${state}`, ROW_STATES[state], ROW_STATES[state].meaning)),
    drawn.has("landed-into")
      ? stateEntry(`${key}/landed-into`, ROW_STATES.landed, into, "landed into <branch>")
      : undefined,
    [...drawn].some(isNotStarted)
      ? boxEntry(`${key}/dashed`, { tone: "neutral", planned: true }, "dashed: not started")
      : undefined,
  ]);
}

/** @type {Readonly<Record<Verdict, string>>} */
const VERDICT_MEANINGS = Object.freeze({
  approved: "a review verdict",
  "changes-requested": "a review verdict",
  running: "the review running now",
  none: "a review recorded as running on a board that has landed or was cancelled: no verdict on record",
});

/**
 * The Legend of the Quality Reviews, and what its findings' figures are.
 * @param {string} prefix  what the tree's keys begin with
 * @param {WorkBoard} args  the repository's model, which gives rows
 * @returns {readonly (BoardElement | undefined)[]}
 */
function reviewsLegend(prefix, { rows }) {
  const key = `${prefix}legend/reviews`;
  const shown = rows.flatMap((row) => reviewsShown(row).map((review) => ({ row, review })));
  const verdicts = new Set(shown.map(({ row, review }) => verdictOf(row, review)));
  const inPlace = new Set(shown.map(({ review }) => inPlaceOf(review)));
  const findings =
    "n findings (n severity; n kind) beside a review's Pill: the findings it returned, their count, then by severity " +
    "(minor, other), then by kind (documentation, test, code)";
  return [
    legendOf(key, "Quality Reviews", [
      ...namesOf(VERDICTS)
        .filter((verdict) => verdicts.has(verdict))
        .map((verdict) => {
          const meaning = `${VERDICT_MEANINGS[verdict]}, by its Quality Review number`;
          return stateEntry(`${key}/${verdict}`, VERDICTS[verdict], meaning);
        }),
      ...namesOf(IN_PLACE)
        .filter((how) => inPlace.has(how))
        .map((how) =>
          boxEntry(`${key}/${how}`, { tone: "neutral" }, `${IN_PLACE[how].words}, ${IN_PLACE[how].meaning}`),
        ),
    ]),
    captionOf(
      `${prefix}legend/findings`,
      shown.some(({ review }) => hasFindings(review)) ? findings : undefined,
    ),
  ];
}

/**
 * Whether the count of a review's findings is written beside it.
 * @param {import("./types.js").Review} review
 * @returns {boolean}
 */
function hasFindings(review) {
  return reviewWords(review) !== undefined && review.findings.length + review.severity.length > 0;
}

/**
 * The Legend of what the Rows wait on, hold up and are held up by.
 * @param {string} prefix  what the tree's keys begin with
 * @param {WorkBoard} args  the repository's model, which gives rows and repo
 * @returns {BoardElement | undefined}
 */
function dependenciesLegend(prefix, { rows, repo }) {
  const key = `${prefix}legend/dependencies`;
  const dependencies = rows.flatMap(({ waitsOn }) => waitsOn);
  const builds = new Set(dependencies.map(buildOf));
  const localities = new Set(dependencies.map((dependency) => localityOf(dependency, repo)?.key));
  const holds = new Set(rows.flatMap((row) => row.blocks.map((blocked) => holdOf(blocked, row))));
  const blocked = rows.some((row) => rowStatus(row) === "next" && row.blockedBy.length > 0);
  return legendOf(key, "Dependencies", [
    ...namesOf(BUILDS)
      .filter((build) => builds.has(build))
      .map((build) =>
        stateEntry(`${key}/build-${build}`, BUILDS[build], `a dependency's build state: ${BUILDS[build].meaning}`),
      ),
    ...namesOf(LOCALITIES)
      .filter((locality) => localities.has(locality))
      .map((locality) => {
        const look = LOCALITIES[locality];
        const word = locality === "external" ? "external · name" : look.word;
        return stateEntry(`${key}/locality-${locality}`, look, `a dependency's locality: ${look.meaning}`, word);
      }),
    dependencies.some(({ why }) => why !== undefined)
      ? legendEntry(`${key}/why`, [], "a dependency with no build state or locality drawn: no rule fits")
      : undefined,
    ...namesOf(HOLDS)
      .filter((hold) => holds.has(hold))
      .map((hold) => stateEntry(`${key}/hold-${hold}`, HOLDS[hold], HOLDS[hold].meaning)),
    blocked
      ? stateEntry(`${key}/blocked`, BLOCKED, "a blocker of the next unit has not landed", "blocked by #n")
      : undefined,
  ]);
}

/**
 * The Legend of the marks on the state Pills.
 * @param {string} prefix  what the tree's keys begin with
 * @param {ReadonlySet<string | undefined>} drawn  the marks drawn, next where a unit up next is
 * @returns {BoardElement | undefined}
 */
function marksLegend(prefix, drawn) {
  const key = `${prefix}legend/marks`;
  /** @type {readonly (readonly [string, Mark, string])[]} */
  const marks = [
    ["active", FullPulse({ tone: "accent" }), "FullPulse, breathing: being worked on now"],
    ["held", Ring({ tone: "accent" }), "Ring alone, still: being worked on, paused while the run waits on you"],
    ["next", Ring({ tone: "accent" }), "UP NEXT still outer Ring: the next unit, not started"],
  ];
  return legendOf(
    key,
    "Marks",
    marks.map(([name, mark, words]) =>
      drawn.has(name) ? boxEntry(`${key}/${name}`, { tone: "neutral", marks: [mark] }, words) : undefined,
    ),
  );
}

/**
 * The Legend of the impacts.
 * @param {string} prefix  what the tree's keys begin with
 * @param {WorkBoard} args  the repository's model, which gives rows
 * @returns {BoardElement | undefined}
 */
function impactLegend(prefix, { rows }) {
  const key = `${prefix}legend/impact`;
  const drawn = new Set(rows.map(impactOf));
  return legendOf(
    key,
    "Impact",
    namesOf(IMPACTS)
      .filter((impact) => drawn.has(impact))
      .map((impact) => stateEntry(`${key}/${impact}`, IMPACTS[impact], IMPACTS[impact].meaning)),
  );
}

/**
 * The Legends of what the tree drew.
 * @param {string} prefix  what the tree's keys begin with
 * @param {WorkBoard} model
 * @param {Forest} args  the repository's issue tree, which gives nodes
 * @returns {readonly (BoardElement | undefined)[]}
 */
function legendsOf(prefix, model, { nodes }) {
  const { rows } = model;
  const pills = rows.flatMap((row) => rowPill(row, rows) ?? []);
  const bare = nodes.filter(({ row }) => row === undefined).map(bareState);
  const states = new Set([
    ...pills.map(({ state }) => state),
    ...bare.flatMap((shown) => (shown !== undefined && "state" in shown ? [shown.state] : [])),
  ]);
  const next = rows.some((row) => rowStatus(row) === "next") ? "next" : undefined;
  return [
    statesLegend(prefix, states),
    ...reviewsLegend(prefix, model),
    dependenciesLegend(prefix, model),
    marksLegend(prefix, new Set([...pills.map(({ mark }) => mark), next])),
    impactLegend(prefix, model),
  ];
}
//endregion

/**
 * The runs of one repository.
 * @param {WorkBoard} model
 * @param {Forest} forest  its issue tree
 * @param {Place} place
 * @returns {readonly BoardElement[]}  the tree, where it holds an issue; what its units are, where it draws one; a line
 *   of words where no run is recorded; and its Legends
 */
export function runsOf(model, forest, place) {
  const { prefix } = place;
  const units =
    "Under a tracking issue, its units in landing order: landed; in progress, or complete and not merged; to come.";
  const tree = treeOf(forest, model, place);
  const hasUnits = forest.nodes.some((node) => unitsOf(node, model).length > 0);
  return kept([
    tree.length === 0 ? undefined : Group({ key: `${prefix}tree`, children: tree }),
    captionOf(`${prefix}units`, hasUnits ? units : undefined),
    model.rows.length === 0 ? Text({ key: `${prefix}none`, text: "No runs recorded yet." }) : undefined,
    ...legendsOf(prefix, model, forest),
  ]);
}
