// A tracking issue's progress, as every board shows it: its units landed of all, those at work with what each does, the
// one up next with what blocks it, and those that stand apart from the count; and the line of an issue that is up next.
// Every function here is pure.
import { Group, Tag, Text } from "../elements/elements.js";
import { BLOCKED, blockersOf, identityIn, nameOf } from "./dependencies.js";
import { pillOf } from "./looks.js";
import { stepName } from "./names.js";
import { captionOf, kept, lineOf } from "./parts.js";
import { counted, joined } from "./words.js";

/** @import { GroupElement } from "../elements/types.js" */
/** @import { Place } from "./parts.js" */
/** @import { Chain, Named, Unit } from "./types.js" */

/**
 * What the run of a unit at work does, in words.
 * @param {Unit} args  the unit, which gives step, route and words
 * @returns {string}  the unit's own words, where it has them, else those of its step
 */
export function unitWords({ step, route, words }) {
  if (words !== undefined) {
    return words;
  }
  switch (step) {
    case undefined:
      return "in progress";
    case "halted":
      return "waiting on you";
    case "escalated":
      return "escalated";
    case "cancelled":
      return "run cancelled";
    default:
      return `in progress (${stepName(step, route)})`;
  }
}

/**
 * A tracking issue's progress: its units landed of all, those at work, the one up next, and those that stand apart from
 * the count. A tracking issue whose run was cancelled has no unit at work and none up next.
 * @param {string} key
 * @param {Chain} chain
 * @param {Place} place
 * @returns {GroupElement}
 */
export function progressOf(key, chain, place) {
  const { total, landed, done, planned, closed, current, next, stopped = false } = chain;
  const units = total === 0 ? "no units yet" : counted(total, "unit");
  const count = `${landed} of ${total}`;
  const planning = planned ? `planned · ${units}` : `${count} landed`;
  const going = done ? `${closed ? "closed" : "landed"} · ${count}` : planning;
  const words = stopped ? `cancelled · ${count} landed` : going;
  const underWay = !done && !planned && !stopped;
  const atWork = (underWay ? current : []).map((unit) => {
    const line = `${key}/current/${identityIn(unit, place.repo)}`;
    return lineOf(line, [nameOf(`${line}/name`, unit, place), Text({ key: `${line}/words`, text: unitWords(unit) })]);
  });
  const line = `${key}/next`;
  const upNext =
    underWay && next !== undefined
      ? lineOf(line, [
          nameOf(`${line}/name`, next, place),
          Text({ key: `${line}/words`, text: "up next" }),
          next.blockedBy.length === 0 ? undefined : Text({ key: `${line}/blocked`, text: "blocked by" }),
          ...blockersOf(`${line}/blocked`, next.blockedBy, place),
        ])
      : undefined;
  /** @type {readonly (readonly [number, string])[]} */
  const out = [
    [chain.complete ?? 0, "complete, not merged"],
    [chain.dropped, "dropped"],
    [chain.deferred, "deferred"],
    [chain.left, "left for later"],
  ];
  const note = joined(out.map(([many, what]) => (many > 0 ? `${many} ${what}` : undefined)));
  return Group({
    key,
    children: kept([
      Text({ key: `${key}/total`, text: words }),
      ...atWork,
      upNext,
      captionOf(`${key}/note`, note === "" ? undefined : note),
    ]),
  });
}

/**
 * The line of an issue or a unit that is up next, with what blocks it.
 * @param {string} key
 * @param {readonly Named[]} blockedBy
 * @param {Place} place
 * @returns {GroupElement | undefined}
 */
export function nextLine(key, blockedBy, place) {
  return lineOf(key, [
    Tag({ key: `${key}/tag`, text: "UP NEXT" }),
    blockedBy.length === 0 ? undefined : pillOf(`${key}/blocked`, BLOCKED),
    ...blockersOf(`${key}/blocked`, blockedBy, place),
  ]);
}
