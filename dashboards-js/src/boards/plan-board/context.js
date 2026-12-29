// The Context at the foot of an issue's board: the parent's roadmap item that the board is, the roadmap, the
// follow-ups and related issues, the trail, the plans and documents, and the notes, a Card each, and the Legends of
// what the Cards drew. No line of it chooses anything: a number beside a title opens GitHub, one that stands alone the
// issue's board where the data names one, a title its board and a file itself, as everywhere on the board. Every
// function here is pure.
import { Card, CodeLabel, Group, Label, Panel, Tag, Text } from "../../elements/elements.js";
import { grid } from "../../elements/placements.js";
import { closedWord } from "../dependencies.js";
import { boardLink, fileFrom, issueIdentity, pathFrom } from "../links.js";
import { known } from "../looks.js";
import {
  captionOf,
  headed,
  issueChip,
  keyPart,
  kept,
  lineOf,
  momentText,
  proseGroup,
  titleLine,
  titleWords,
} from "../parts.js";
import { systemTone } from "../systems.js";
import { counted } from "../words.js";
import { noneWords } from "./design.js";
import { legendsOf } from "./legends.js";
import { referenceOf, systemAction } from "./references.js";
import { heldLines, stateElement } from "./row-parts.js";
import { runState, unitScope } from "./run-parts.js";
import { eachOnce } from "./standing.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Moment } from "../reading.js" */
/** @import * as Model from "./types.js" */
/** @typedef {Model.Row & { readonly unit: Model.BoardUnit }} UnitRow  a Row that has a unit */

//region What the Cards share
/**
 * A Card's first line: its words as a caption, and a moment after them.
 * @param {string} key  the Card's
 * @param {string | undefined} words
 * @param {Moment | undefined} [moment]
 * @returns {Types.GroupElement | undefined}  undefined where the Card has neither
 */
function countLine(key, words, moment) {
  return lineOf(`${key}/count`, [
    captionOf(`${key}/count/words`, words),
    moment && momentText(`${key}/count/at`, moment, "caption"),
  ]);
}

/**
 * A Card of the Context.
 * @param {string} key
 * @param {string} text  its heading
 * @param {readonly (Types.BoardElement | undefined)[]} children  undefined ones are left out
 * @returns {Types.CardElement}
 */
function cardOf(key, text, children) {
  return Card({ key, text, children: kept(children) });
}

/**
 * A note after what a line holds: a Text of a dash where something stands before it, then the note as a sentence.
 * @param {string} key  the line's
 * @param {string | undefined} note
 * @param {boolean} isAfter  whether something stands before it
 * @param {Model.Board} board
 * @returns {readonly (Types.BoardElement | undefined)[]}  empty for no note
 */
function noteAfter(key, note, isAfter, { place }) {
  const said = proseGroup(`${key}/note`, note, place);
  return said === undefined ? [] : [isAfter ? Text({ key: `${key}/dash`, text: "—" }) : undefined, said];
}

/**
 * An action as an element's fields hold it.
 * @param {Types.Action | undefined} action
 * @returns {{ readonly action?: Types.Action }}
 */
function opening(action) {
  return action === undefined ? {} : { action };
}

/**
 * What opens the repository's two boards. An address is read from the board's own folder; where the data's links
 * name none for a board, or one that leads out of the repository, nothing opens it. With no links at all, a board
 * written before its data named them, the two stand at the repository's own places, read from its root.
 * @param {Model.PlanBoard} model
 * @returns {{ readonly work?: Types.Action; readonly state?: Types.Action }}  the work board by the key of the
 *   board.json beside its page, and the state board by its file
 */
function boardAddresses({ folder, links, repo }) {
  /** @param {string | undefined} address @param {string} own  @returns {string | undefined} */
  const pathOf = (address, own) => {
    if (links === undefined) {
      return own;
    }
    return address === undefined ? undefined : pathFrom(folder, address);
  };
  const workPath = pathOf(links?.workBoard, "docs/plans/index.html");
  const statePath = pathOf(links?.repoBoard ?? links?.repoPage, "docs/dashboards/index.html");
  const work = workPath === undefined ? undefined : boardLink(repo, { path: workPath }, "board.json");
  const state = statePath === undefined ? undefined : fileFrom("", statePath);
  return { ...(work === undefined ? {} : { work }), ...(state === undefined ? {} : { state }) };
}
//endregion

//region The roadmap
/**
 * Whether an item of a roadmap is this board's: it has its issue's number and no other repository.
 * @param {Model.RoadmapItem} item
 * @param {Model.PlanBoard} model
 * @returns {boolean}
 */
function isOwn({ issue, repo }, model) {
  return issue === model.issue && repo === undefined;
}

/**
 * The items of a roadmap, each issue once, the first item that names it.
 * @param {Model.Roadmap} roadmap
 * @param {Model.Board} board
 * @returns {readonly Model.RoadmapItem[]}
 */
function itemsOf({ items }, { place }) {
  return eachOnce(items, ({ issue, repo }) => issueIdentity(issue, repo, place.repo));
}

/**
 * An item's state on the tracker, in small letters, the two fields read in either case of letters.
 * @param {Model.RoadmapItem} item
 * @returns {string | undefined}  open; closed, with why where it was not planned or is a duplicate; another state as it
 *   is written; undefined for none recorded
 */
function itemState({ state, stateReason }) {
  if (state === undefined) {
    return undefined;
  }
  const said = state.toUpperCase();
  return closedWord(said, stateReason?.toUpperCase()) ?? (said === "OPEN" ? "open" : state);
}

/**
 * An item of a roadmap as one line: its issue and its title, its state, and on the item that is this board that it
 * is, with the section of the roadmap it stands under where its data gives a reference to it.
 * @param {string} key
 * @param {Model.RoadmapItem} item
 * @param {Model.Board} board
 * @returns {Types.GroupElement}
 */
function itemLine(key, item, board) {
  const { model, place, refs } = board;
  const { issue, ref, repo, section, title } = item;
  const own = isOwn(item, model)
    ? [
        captionOf(`${key}/this`, "this board"),
        ...referenceOf(
          `${key}/section`,
          ref,
          refs,
          section === undefined ? "its roadmap section" : `roadmap: ${section}`,
        ),
      ]
    : [];
  return titleLine(key, { number: issue, repo, title }, place, {
    after: [captionOf(`${key}/state`, itemState(item)), ...own],
  });
}

/**
 * The Card of the parent's roadmap item that this board is.
 * @param {Model.Board} board
 * @returns {Types.CardElement | undefined}  undefined on an issue's board, with no roadmap, and where the roadmap names
 *   no item with this issue's number and no other repository
 */
function itemCard(board) {
  const { model, place } = board;
  const { roadmap, tracking } = model;
  const items = tracking && roadmap !== undefined ? itemsOf(roadmap, board) : [];
  const index = items.findIndex((item) => isOwn(item, model));
  const item = items[index];
  if (roadmap === undefined || item === undefined) {
    return undefined;
  }
  const key = "context/item";
  const { asOf, issue, title } = roadmap;
  const among = items.length > 1 ? ` · ${index + 1} of ${counted(items.length, "item")}` : "";
  return cardOf(key, "Roadmap item", [
    countLine(key, `#${issue}${among}`, asOf),
    titleLine(`${key}/parent`, { number: issue, title }, place),
    itemLine(`${key}/own`, item, board),
  ]);
}

/**
 * Whether a Row has a unit.
 * @param {Model.Row} row
 * @returns {row is UnitRow}
 */
function isUnit(row) {
  return row.unit !== undefined;
}

/**
 * A unit of a tracking issue's board among the roadmap: a line of its number, its issue and its Row's name, or the
 * name alone, its state, how its run goes and whether it is up next; and below it, for a unit with no mirror of its
 * run, what holds it back and what is read of it.
 * @param {string} key
 * @param {UnitRow} row
 * @param {Model.Board} board
 * @returns {Types.GroupElement}
 */
function unitGroup(key, row, board) {
  const { place, standing } = board;
  const { n, named } = row.unit;
  const scope = unitScope(row, key, board);
  const line = `${key}/line`;
  return Group({
    key,
    children: kept([
      lineOf(line, [
        n === undefined ? undefined : Text({ key: `${line}/number`, text: `${n}.` }),
        named.issue === undefined
          ? Text({ key: `${line}/name`, text: titleWords(row.name) ?? row.id })
          : titleLine(`${line}/issue`, { number: named.issue, repo: named.repo, title: row.name }, place),
        stateElement(`${line}/state`, row, board),
        scope && runState(`${line}/run`, scope, false),
        standing.next === row ? Tag({ key: `${line}/next`, text: "UP NEXT" }) : undefined,
      ]),
      ...(scope === undefined ? heldLines(key, row, board) : []),
    ]),
  });
}

/**
 * The Card of the roadmap, by the first that fits: a tracking issue's units; the items of the roadmap an issue's data
 * holds; for an issue with a parent, where its roadmap is listed; and for any other, that no roadmap item claims it.
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function roadmapCard(board) {
  const { model, place } = board;
  const { issue, parent, roadmap, rows, run, tracking } = model;
  const key = "context/roadmap";
  const text = "Roadmap";
  if (tracking) {
    const units = rows.filter(isUnit);
    return cardOf(key, text, [
      countLine(key, `#${issue} · ${counted(units.length, "unit")}`, run.updated),
      ...(units.length === 0
        ? [Text({ key: `${key}/none`, text: noneWords(board) })]
        : units.map((row) => unitGroup(`${key}/unit/${row.id}`, row, board))),
    ]);
  }
  if (roadmap !== undefined) {
    return cardOf(key, text, [
      countLine(key, undefined, roadmap.asOf),
      titleLine(`${key}/parent`, { number: roadmap.issue, title: roadmap.title }, place),
      ...itemsOf(roadmap, board).map((item) =>
        itemLine(`${key}/item/${issueIdentity(item.issue, item.repo, place.repo)}`, item, board),
      ),
    ]);
  }
  const { state, work } = boardAddresses(model);
  const words = `${key}/words`;
  const workBoard = Text({ key: `${words}/work-board`, ...opening(work), text: "repository work board" });
  /** @param {string} name @param {string} said */
  const part = (name, said) => Text({ key: `${words}/${name}`, text: said });
  if (parent !== undefined) {
    return cardOf(key, text, [
      lineOf(words, [
        part("before", `#${issue} is a unit of the tracking issue`),
        issueChip(`${words}/parent`, parent.issue, parent.repo, place),
        part("middle", ": its tracking board lists its roadmap item and units, and the"),
        workBoard,
        part("after", "the roadmap."),
      ]),
    ]);
  }
  return cardOf(key, text, [
    lineOf(words, [
      part("before", `No roadmap item claims #${issue}: it has no tracking parent. The`),
      workBoard,
      part("middle", "and the"),
      Text({ key: `${words}/state-board`, ...opening(state), text: "repository state board" }),
      part("after", "show the roadmap."),
    ]),
  ]);
}
//endregion

//region Follow-ups and related issues
/**
 * The Card of the follow-ups and the related issues: a line each, one with an issue by its issue and title, else one
 * with a name by that name and that it is not filed, else by its number among the follow-ups read, which leave out an
 * entry of the data that holds neither an issue, a name nor a note; then its note. One named twice stands once.
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function followUpsCard(board) {
  const { model, place } = board;
  const key = "context/follow-ups";
  const placed = model.followUps.map((followUp, index) => ({ followUp, n: index + 1 }));
  const held = eachOnce(placed, ({ followUp: { issue, name, repo } }) => {
    if (issue !== undefined) {
      return `issue ${issueIdentity(issue, repo, place.repo)}`;
    }
    return name === undefined ? undefined : `name ${name}`;
  });
  return cardOf(key, "Follow-ups and related issues", [
    countLine(key, String(held.length)),
    ...(held.length === 0
      ? [Text({ key: `${key}/none`, text: "None recorded." })]
      : held.map(({ followUp: { issue, name, note, repo, title }, n }) => {
          if (issue !== undefined) {
            const at = `${key}/issue/${issueIdentity(issue, repo, place.repo)}`;
            return titleLine(at, { number: issue, repo, title }, place, { after: noteAfter(at, note, true, board) });
          }
          if (name !== undefined) {
            const at = `${key}/name/${keyPart(name)}`;
            return lineOf(at, [
              CodeLabel({ key: `${at}/name`, text: name }),
              captionOf(`${at}/filed`, "not filed"),
              ...noteAfter(at, note, true, board),
            ]);
          }
          return lineOf(`${key}/${n}`, noteAfter(`${key}/${n}`, note, false, board));
        })),
  ]);
}
//endregion

//region The trail
/** What the Tag of each phase the board knows says. */
const PHASES = Object.freeze({ gap: "GAP", considered: "CONSIDERED", verdict: "VERDICT", built: "BUILT" });

/**
 * What the Tag of a phase says.
 * @param {string} phase
 * @returns {string}  another phase as it is written
 */
function phaseWords(phase) {
  const name = known(PHASES, phase);
  return name === undefined ? phase : PHASES[name];
}

// A line of the trail that says a run did not run for a stretch, which the board says nowhere.
//language=RegExp
const NOT_RUNNING = /^Run not running for /u;

/**
 * An event of the trail: a milestone or a line, with the end of its key, its place in its own list of the data.
 * @typedef {{
 *   readonly at: string;
 *   readonly date?: Moment;
 *   readonly phase?: string;
 *   readonly label?: string;
 *   readonly note?: string;
 *   readonly ref?: string;
 * }} TrailEvent
 */

/**
 * The order of two events by their moments: one whose date names no day first; then by day; on a day, one with no time
 * before one with a time, and those with a time by their instant.
 * @param {TrailEvent} first
 * @param {TrailEvent} second
 * @returns {number}  0 for two at the same moment
 */
function byMoment(first, second) {
  const [one, other] = [first.date, second.date];
  if (one?.day === undefined || other?.day === undefined) {
    return Number(one?.day !== undefined) - Number(other?.day !== undefined);
  }
  if (one.day !== other.day) {
    return one.day - other.day;
  }
  if (one.seconds === undefined || other.seconds === undefined) {
    return Number(one.seconds !== undefined) - Number(other.seconds !== undefined);
  }
  return one.seconds - other.seconds;
}

/**
 * The events of the trail, the milestones and the lines in one list, in the order of their moments; at the same
 * moment the milestones, then the lines, each in the data's order. A line that says a run did not run is left out.
 * @param {Model.PlanBoard} model
 * @returns {readonly TrailEvent[]}
 */
function trailOf({ milestones, trail }) {
  /** @type {readonly TrailEvent[]} */
  const events = [
    ...milestones.map(({ column, ...milestone }, index) => ({
      ...milestone,
      ...(column === undefined ? {} : { phase: column }),
      at: `milestone/${index + 1}`,
    })),
    ...trail
      .map((line, index) => ({ ...line, at: `line/${index + 1}` }))
      .filter(({ label }) => !NOT_RUNNING.test(label ?? "")),
  ];
  return events
    .map((event, index) => ({ event, index }))
    .toSorted((first, second) => byMoment(first.event, second.event) || first.index - second.index)
    .map(({ event }) => event);
}

/**
 * The Card of the trail: a line for each event, its moment, its phase, its words, its note and its reference.
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function trailCard(board) {
  const { model, place, refs } = board;
  const key = "context/trail";
  const events = trailOf(model);
  return cardOf(key, "Trail", [
    countLine(key, counted(events.length, "event")),
    ...(events.length === 0
      ? [Text({ key: `${key}/none`, text: "No dated events yet." })]
      : events.map(({ at: end, date, label, note, phase, ref }) => {
          const at = `${key}/${end}`;
          return lineOf(at, [
            date && momentText(`${at}/at`, date),
            phase === undefined ? undefined : Tag({ key: `${at}/phase`, text: phaseWords(phase) }),
            proseGroup(`${at}/label`, label, place),
            proseGroup(`${at}/note`, note, place),
            ...referenceOf(`${at}/ref`, ref, refs),
          ]);
        })),
  ]);
}
//endregion

//region Plans and documents
/**
 * The Card of the plans and documents: a line for each document, its reference and its note; then the repository's
 * two boards, and each system whose name opens something.
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function documentsCard(board) {
  const { model, refs } = board;
  const key = "context/documents";
  const { state, work } = boardAddresses(model);
  /** @param {string} name @param {Types.BoardElement} opener  what carries the action @param {string} words */
  const named = (name, opener, words) => lineOf(`${key}/${name}`, [opener, captionOf(`${key}/${name}/words`, words)]);
  /** @param {string} name @param {Types.Action | undefined} action @param {string} text @param {string} words */
  const boardLine = (name, action, text, words) =>
    named(name, Text({ key: `${key}/${name}/name`, ...opening(action), text }), words);
  return cardOf(key, "Plans and documents", [
    ...model.documents.map(({ label, note, path }, index) => {
      const at = `${key}/document/${index + 1}`;
      const reference =
        path === undefined
          ? [label === undefined ? undefined : Text({ key: `${at}/ref`, text: label })]
          : referenceOf(`${at}/ref`, path, refs, label);
      return lineOf(at, [...reference, ...noteAfter(at, note, kept(reference).length > 0, board)]);
    }),
    boardLine("work-board", work, "Repository work board", "every run in the repository"),
    boardLine("state-board", state, "Repository state board", "the repository as built"),
    ...model.systems.map((system) => {
      const action = systemAction(system, model);
      const name = `system/${system.slug}`;
      return action === undefined
        ? undefined
        : named(
            name,
            Label({ key: `${key}/${name}/name`, tone: systemTone(system), action, text: system.name ?? system.slug }),
            "its system board",
          );
    }),
  ]);
}
//endregion

//region Notes
/**
 * The Card of the notes: each under its name, in the order of the names' code units, an entry a line of its words and
 * its moment.
 * @param {Model.Board} board
 * @returns {Types.CardElement | undefined}  undefined where the data has no note
 */
function notesCard({ model, place }) {
  const key = "context/notes";
  if (model.notes.length === 0) {
    return undefined;
  }
  return cardOf(
    key,
    "Notes",
    model.notes.map(([name, entries]) => {
      const at = `${key}/note/${keyPart(name)}`;
      return headed(
        at,
        `${name}.`,
        entries.map(({ what, when }, index) => {
          const entry = `${at}/${index + 1}`;
          return lineOf(entry, [
            proseGroup(`${entry}/text`, what, place),
            when && momentText(`${entry}/when`, when, "caption"),
          ]);
        }),
      );
    }),
  );
}
//endregion

/** The Legends the Context asks for. */
const LEGENDS = Object.freeze(["systems", "states", "runs", "marks"]);

/**
 * The Context: the Cards of the roadmap item, the roadmap, the follow-ups, the trail, the documents and the notes, in
 * a grid of three columns, and the Legends of what they drew.
 * @param {Model.Board} board
 * @returns {Types.PanelElement}
 */
export function contextPanel(board) {
  const { model } = board;
  const drawn = [
    Group({
      key: "context/cards",
      place: grid({ columns: 3 }),
      children: kept([
        itemCard(board),
        roadmapCard(board),
        followUpsCard(board),
        trailCard(board),
        documentsCard(board),
        notesCard(board),
      ]),
    }),
  ];
  return Panel({
    key: "context",
    text: "Context",
    children: [
      ...drawn,
      ...legendsOf("context/legend", drawn, LEGENDS, {
        board,
        waitsOn: [],
        holds: [],
        // The systems whose names the documents draw in their colours.
        systems: model.systems.filter((system) => systemAction(system, model) !== undefined).map(({ slug }) => slug),
        display: "context",
      }),
    ],
  });
}
