// The run's time by its steps: every visit of the board's own run with its two bounds, read from the record alone, and
// the time behind each KPI Tile. A bound is a whole second from 1970. One the record does not give stays unknown, and
// no clock is read: a visit under way runs to the board's last update. A wait on the user and an outage bound the
// visits around them and are nothing of their own. Every table is frozen, and every function here is pure.
import { dayOfSecond } from "../calendar.js";
import { passName, stepName, workTone } from "../names.js";
import { verdictIn } from "../reviews.js";
import { percentOf, spanWords } from "../words.js";
import { identitiesOf, recordedOf } from "./history.js";
import { routeOf, runStandingOf } from "./standing.js";
import { familyOf, fixName, stepsOf } from "./steps.js";

/** @import { Moment } from "../reading.js" */
/** @import * as Model from "./types.js" */

/**
 * A visit while its bounds are worked out: day, the day the record gives it.
 * @typedef {{
 *   readonly step: string;
 *   readonly pass: number | undefined;
 *   readonly route: string | undefined;
 *   readonly identity: string;
 *   readonly start: Model.Bound | undefined;
 *   readonly end: Model.Bound | undefined;
 *   readonly day: number | undefined;
 *   readonly running: boolean;
 * }} Draft
 */
/**
 * What the rules of the times read: line, the steps of the run in their order; isLive, whether it is under way; step,
 * the one it is at then; openWait, when the question it waits on was put, or when it stopped where no wait is recorded;
 * outages, those that have ended, each by its two ends; and gaps, the waits that have ended and those outages.
 * @typedef {{
 *   readonly model: Model.PlanBoard;
 *   readonly line: readonly string[];
 *   readonly isLive: boolean;
 *   readonly step: string | undefined;
 *   readonly openWait: Moment | undefined;
 *   readonly outages: readonly { readonly since: number; readonly ended: number }[];
 *   readonly gaps: readonly { readonly since: number; readonly ended: number }[];
 * }} Context
 */

//region Moments and places
/**
 * A bound at a time.
 * @param {number | undefined} at
 * @param {Model.Bound["how"]} [how]
 * @returns {Model.Bound | undefined}  undefined for no time
 */
function boundAt(at, how = "exact") {
  return at === undefined ? undefined : Object.freeze({ at, how, clamped: false, merge: false });
}

/**
 * The day of a moment.
 * @param {Moment | undefined} moment
 * @returns {number | undefined}
 */
function dayOf(moment) {
  return moment?.seconds === undefined ? moment?.day : dayOfSecond(moment.seconds);
}

/**
 * The stretches of a run that have both their ends.
 * @param {readonly Model.Stretch[]} stretches
 * @returns {readonly { readonly since: number; readonly ended: number }[]}
 */
function closedStretches(stretches) {
  return stretches.flatMap(({ ended, since }) =>
    since?.seconds === undefined || ended?.seconds === undefined
      ? []
      : [{ since: since.seconds, ended: ended.seconds }],
  );
}

/**
 * What the rules of the times read of a board.
 * @param {Model.PlanBoard} model
 * @param {Model.Standing} standing
 * @returns {Context}
 */
function contextOf(model, standing) {
  const { run } = model;
  const isLive = !standing.landed && !standing.stopped;
  const line = stepsOf(run).filter((step) => step !== "landed");
  const isInLine = standing.step !== undefined && line.includes(standing.step);
  const open = run.waits.find(({ ended, since }) => since?.seconds !== undefined && ended?.seconds === undefined);
  const stop = standing.held && run.since?.seconds !== undefined ? run.since : undefined;
  const outages = closedStretches(run.outages);
  return {
    model,
    line,
    isLive,
    step: isLive && isInLine ? standing.step : undefined,
    openWait: open?.since ?? stop,
    outages,
    gaps: [...closedStretches(run.waits), ...outages],
  };
}
//endregion

//region The visits
/**
 * The visits the history records, by their ends.
 * @param {Context} context
 * @returns {readonly Draft[]}
 */
function recordedVisits({ line, model }) {
  const visits = line.flatMap((step) => {
    const recorded = model.run.history.find(([name]) => name === step)?.[1] ?? [];
    const identities = identitiesOf(recorded);
    return recorded.map((visit, index) => {
      const { ended, qa, remediation, since } = visit;
      const [review] = step === "qa" || step === "remediation" ? qa : [];
      const fix = step === "remediation" ? remediation : undefined;
      return {
        step,
        pass: fix?.pass ?? review?.pass,
        route: step === "remediation" ? (fix?.route ?? review?.route) : undefined,
        identity: identities[index] ?? String(index + 1),
        start: boundAt(since?.seconds),
        end: boundAt(ended?.seconds),
        day: dayOf(since) ?? dayOf(ended),
        running: false,
      };
    });
  });
  /** @param {Draft} visit */
  const timeOf = ({ end, start }) => (end ?? start)?.at ?? 0;
  // The visits stand in the order of their steps already, and the sort keeps it for two of one time.
  return visits.toSorted((first, second) => timeOf(first) - timeOf(second));
}

/**
 * The visits of a finished step with none recorded: one per review, or one.
 * @param {Context} context
 * @param {string} step
 * @returns {readonly Draft[]}  empty for a step the board holds nothing of
 */
function readBackVisit({ model }, step) {
  const record = recordedOf(model, step);
  const { ended, interview, milestones, qa, questions, sized, stages, trail, units } = record;
  if (qa.length > 0) {
    return qa.map(({ at, date, pass, route }) => ({
      step,
      pass,
      route: step === "remediation" ? route : undefined,
      identity: `pass-${pass}`,
      start: undefined,
      end: step === "qa" ? boundAt(at?.seconds) : undefined,
      day: dayOf(at ?? date ?? ended),
      running: false,
    }));
  }
  const isHeld = sized !== undefined || units !== undefined;
  if (!isHeld && [trail, milestones, interview, questions, stages].every(({ length }) => length === 0)) {
    return [];
  }
  return [
    {
      step,
      pass: undefined,
      route: undefined,
      identity: "recorded",
      start: undefined,
      end: boundAt(sized?.seconds),
      day: dayOf(ended),
      running: false,
    },
  ];
}

/**
 * The recorded visits with those of the finished steps that have none, each before the first recorded one of a later
 * step.
 * @param {Context} context
 * @param {readonly Draft[]} recorded
 * @returns {{ readonly visits: readonly Draft[]; readonly left: readonly string[] }}  left, the steps the board holds
 *   nothing of
 */
function readBackVisits(context, recorded) {
  const { isLive, line, step: now } = context;
  const last = isLive ? line.indexOf(now ?? "") : line.length;
  const bare = line.filter((step, index) => index < last && !recorded.some((visit) => visit.step === step));
  const read = bare.map((step) => ({ step, visits: readBackVisit(context, step) }));
  /** @param {Draft} visit */
  const placeOf = ({ step }) => line.indexOf(step);
  /** @param {Draft} visit */
  const isOfReview = ({ step }) => step === "qa" || step === "remediation";
  const sorted = read
    .flatMap(({ visits }) => visits)
    .toSorted((first, second) => {
      const byReview = isOfReview(first) && isOfReview(second) ? (first.pass ?? 0) - (second.pass ?? 0) : 0;
      return byReview || placeOf(first) - placeOf(second);
    });
  // One read back goes behind those read back before it, so each is put before a recorded visit in turn.
  const slots = sorted.map((visit) => {
    const slot = recorded.findIndex((other) => placeOf(other) > placeOf(visit));
    return { visit, slot: slot === -1 ? recorded.length : slot };
  });
  const visits = [...recorded, undefined].flatMap((visit, index) => [
    ...slots.filter(({ slot }) => slot === index).map(({ visit: before }) => before),
    ...(visit === undefined ? [] : [visit]),
  ]);
  return { visits, left: read.filter(({ visits: held }) => held.length === 0).map(({ step }) => step) };
}

/**
 * The visit a run under way is at: to its last update, or, while it waits, to the question that cut it short.
 * @param {Context} context
 * @returns {Draft | undefined}  undefined for a run that is over, for one at no step of its line, and for a wait whose
 *   visit is on record or was ended by an outage
 */
function visitUnderWay({ model, openWait, outages, step }) {
  const { run } = model;
  if (step === undefined) {
    return undefined;
  }
  const recorded = run.history.find(([name]) => name === step)?.[1] ?? [];
  const asked = openWait?.seconds;
  const isOver = recorded.some(({ ended }) => ended?.seconds === asked) || outages.some(({ ended }) => ended === asked);
  if (asked !== undefined && isOver) {
    return undefined;
  }
  const running = asked === undefined;
  const since = running && run.step === step ? run.since : undefined;
  const end = running ? run.updated : openWait;
  const own = { ...(since && { since }), ...(running || openWait === undefined ? {} : { ended: openWait }), running };
  const identities = identitiesOf([...recorded, own]);
  const passes = run.qa.filter((review) => verdictIn(review, false) !== "running").map(({ pass }) => pass);
  const fix = step === "remediation" ? run.remediation : undefined;
  return {
    step,
    pass: step === "qa" ? Math.max(0, ...passes) + 1 : fix?.pass,
    route: fix?.route,
    identity: identities.at(-1) ?? "running",
    start: boundAt(since?.seconds),
    end: boundAt(end?.seconds, running ? "now" : "exact"),
    day: dayOf(since),
    running,
  };
}
//endregion

//region The bounds
/**
 * The visits of a run that is over, the last ending at its merge.
 * @param {Context} context
 * @param {readonly Draft[]} visits
 * @returns {readonly Draft[]}
 */
function endAtMerge({ isLive, model }, visits) {
  const last = visits.at(-1);
  const at = model.asBuilt?.at?.seconds;
  // A merge before the last visit began is no end of it.
  if (isLive || last === undefined || at === undefined || (last.start !== undefined && at < last.start.at)) {
    return visits;
  }
  const end = Object.freeze(/** @type {const} */ ({ at, how: "exact", clamped: false, merge: true }));
  return [...visits.slice(0, -1), { ...last, end }];
}

/**
 * Whether a visit is a neighbour of the one before it: of the same step, of the next in the line, or of an earlier one.
 * @param {readonly string[]} line
 * @param {Draft | undefined} before
 * @param {Draft | undefined} after
 * @returns {boolean}
 */
function areNeighbours(line, before, after) {
  return before !== undefined && after !== undefined && line.indexOf(after.step) - line.indexOf(before.step) <= 1;
}

/**
 * The visits with each missing bound taken from a neighbour's, once along the list. Across a wait or an outage a bound
 * passes as its other end.
 * @param {Context} context
 * @param {readonly Draft[]} visits
 * @param {"exact" | "approx"} how  the bounds that pass
 * @returns {readonly Draft[]}  the same list where nothing changes
 */
function handedOn({ gaps, line }, visits, how) {
  /** @param {number} at */
  const back = (at) => gaps.find(({ ended }) => ended === at)?.since ?? at;
  /** @param {number} at */
  const forth = (at) => gaps.find(({ since }) => since === at)?.ended ?? at;
  const passed = [...visits];
  let isChanged = false;
  for (let index = 0; index + 1 < passed.length; index += 1) {
    const before = passed[index];
    const after = passed[index + 1];
    if (before === undefined || after === undefined || !areNeighbours(line, before, after)) {
      continue;
    }
    if (before.end === undefined && after.start?.how === how) {
      passed[index] = { ...before, end: boundAt(back(after.start.at), how) };
      isChanged = true;
    } else if (after.start === undefined && before.end?.how === how) {
      passed[index + 1] = { ...after, start: boundAt(forth(before.end.at), how) };
      isChanged = true;
    }
  }
  return isChanged ? passed : visits;
}

/** The most times the exact bounds are handed on along the list. */
const ROUNDS = 4;

/**
 * The visits with each missing bound a neighbour's exact one gives.
 * @param {Context} context
 * @param {readonly Draft[]} visits
 * @returns {readonly Draft[]}
 */
function passBounds(context, visits) {
  let current = visits;
  for (let round = 0; round < ROUNDS; round += 1) {
    const next = handedOn(context, current, "exact");
    if (next === current) {
      return current;
    }
    current = next;
  }
  return current;
}

/**
 * An approximate bound held between the exact ones around it.
 * @param {Model.Bound} bound
 * @param {readonly (Model.Bound | undefined)[]} before  the bounds before it
 * @param {readonly (Model.Bound | undefined)[]} after  the bounds after it
 * @returns {Model.Bound}
 */
function heldBetween(bound, before, after) {
  const next = after.find((other) => other?.how === "exact");
  const last = before.findLast((other) => other?.how === "exact");
  const late = next !== undefined && bound.at > next.at ? next.at : undefined;
  const early = last !== undefined && bound.at < last.at ? last.at : undefined;
  const at = late ?? early;
  return at === undefined ? bound : Object.freeze({ at, how: "exact", clamped: true, merge: false });
}

/**
 * The visits with the bounds that were worked out after them, where the record gives none: the time the update of a
 * step arrived, never past a recorded bound.
 * @param {Context} context
 * @param {readonly Draft[]} visits
 * @returns {readonly Draft[]}
 */
function approximateBounds(context, visits) {
  const arrivals = (context.model.asBuilt?.approx ?? []).filter(({ source }) => source === "arrival");
  if (arrivals.length === 0) {
    return visits;
  }
  const filled = visits.map((visit) => {
    const place = visits.filter(({ step }) => step === visit.step).indexOf(visit) + 1;
    const own = arrivals.filter((arrival) => arrival.step === visit.step && (arrival.visit || 1) === place);
    /** @param {"since" | "ended"} side */
    const at = (side) => own.map((arrival) => arrival[side]?.seconds).find((seconds) => seconds !== undefined);
    return {
      ...visit,
      start: visit.start ?? boundAt(at("since"), "approx"),
      end: visit.end ?? boundAt(at("ended"), "approx"),
    };
  });
  const passed = handedOn(context, filled, "approx");
  // Each visit's two bounds in one list, so that the bounds of neighbours follow each other.
  const bounds = passed.flatMap(({ end, start }) => [start, end]);
  /** The visit each stretch of neighbours begins at. */
  const heads = passed.map((visit, index) => !areNeighbours(context.line, passed[index - 1], visit));
  // The visit at n has its bounds at 2n and 2n + 1. An approximate one is held between those of its stretch.
  bounds.forEach((bound, index) => {
    if (bound?.how === "approx") {
      const own = Math.floor(index / 2);
      const next = heads.indexOf(true, own + 1);
      const first = 2 * heads.lastIndexOf(true, own);
      const last = next === -1 ? bounds.length : 2 * next;
      bounds[index] = heldBetween(bound, bounds.slice(first, index), bounds.slice(index + 1, last));
    }
  });
  return passed.map((visit, index) => ({ ...visit, start: bounds[2 * index], end: bounds[2 * index + 1] }));
}

/**
 * The visits with the start a step's first commit gives: the step was under way by then.
 * @param {Context} context
 * @param {readonly Draft[]} visits
 * @returns {readonly Draft[]}  a step of several visits as it was
 */
function firstCommits({ model }, visits) {
  return visits.map((visit) => {
    const { end, start, step } = visit;
    const times = (model.asBuilt?.commits ?? [])
      .filter((commit) => commit.step === step)
      .map(({ at }) => at?.seconds)
      .filter((at) => at !== undefined);
    const isAlone = visits.filter((other) => other.step === step).length === 1;
    if (!isAlone || times.length === 0) {
      return visit;
    }
    const at = Math.min(...times);
    const isWanted = start === undefined || (start.how === "approx" && at < start.at);
    return isWanted && (end === undefined || at <= end.at) ? { ...visit, start: boundAt(at, "by") } : visit;
  });
}
//endregion

//region The names and the times
/**
 * What each visit is called, with the route of a fix.
 * @param {Context} context
 * @param {readonly Draft[]} visits
 * @returns {readonly (Draft & { readonly label: string })[]}
 */
function nameVisits({ isLive, model }, visits) {
  const { run } = model;
  const { route: last } = runStandingOf(run, !isLive).context;
  return visits.map((visit) => {
    const { pass, step } = visit;
    const own = visits.filter((other) => other.step === step);
    const parts = own.filter((other) => pass !== undefined && other.pass === pass);
    const nth = own.length > 1 ? ` · visit ${own.indexOf(visit) + 1}` : "";
    const part = parts.length > 1 ? ` · visit ${parts.indexOf(visit) + 1}` : "";
    if (step === "remediation") {
      const route = visit.route ?? (pass === undefined ? undefined : routeOf(run, pass)) ?? last;
      const label = pass === undefined ? `${stepName(step, route)}${nth}` : `${fixName(route, pass)}${part}`;
      return { ...visit, route, label };
    }
    return {
      ...visit,
      label: step === "qa" && pass !== undefined ? `${passName(pass)}${part}` : `${stepName(step)}${nth}`,
    };
  });
}

/**
 * The visits with how long each took and the shade of its step.
 * @param {Context} context
 * @param {readonly (Draft & { readonly label: string })[]} visits
 * @returns {readonly Model.TimedVisit[]}
 */
function timeVisits({ line }, visits) {
  const visited = line.filter((step) => visits.some((visit) => visit.step === step));
  return Object.freeze(
    visits.map(({ day, end, identity, label, pass, route, running, start, step }) => {
      const family = familyOf(step);
      const steps = visited.filter((other) => familyOf(other) === family);
      const isTimed = (start?.how === "exact" || start?.how === "approx") && end !== undefined;
      const span = isTimed ? end.at - start.at : undefined;
      return Object.freeze({
        step,
        ...(pass === undefined ? {} : { pass }),
        ...(route === undefined ? {} : { route }),
        label,
        identity,
        family,
        // A step alone in its family takes the middle shade.
        shade: steps.length === 1 ? 50 : percentOf(steps.indexOf(step), steps.length - 1),
        ...(start === undefined ? {} : { start }),
        ...(end === undefined ? {} : { end }),
        ...(span === undefined || span < 0 ? {} : { seconds: span }),
        disordered: span !== undefined && span < 0,
        approx: start?.how === "approx" || end?.how === "approx",
        running,
        ...(day === undefined ? {} : { day }),
      });
    }),
  );
}

/**
 * The visits of a board's own run, each with its times.
 * @param {Model.PlanBoard} model
 * @param {Model.Standing} standing
 * @returns {Model.Timed}
 */
export function timelineOf(model, standing) {
  const context = contextOf(model, standing);
  const { left, visits } = readBackVisits(context, recordedVisits(context));
  const underWay = visitUnderWay(context);
  const all = endAtMerge(context, underWay === undefined ? visits : [...visits, underWay]);
  const bounded = firstCommits(context, approximateBounds(context, passBounds(context, all)));
  return Object.freeze({ visits: timeVisits(context, nameVisits(context, bounded)), left: Object.freeze(left) });
}
//endregion

//region What a visit is drawn by
/**
 * A time in words.
 * @param {{ readonly seconds?: number; readonly approx: boolean; readonly running: boolean }} time
 * @returns {string}  such as 1 h 5 min, ≈ 1 h 5 min or 1 h 5 min so far; a dash for none
 */
export function timedWords({ approx, running, seconds }) {
  return seconds === undefined ? "—" : `${approx ? "≈ " : ""}${spanWords(seconds)}${running ? " so far" : ""}`;
}

/**
 * The key of a visit's line in the Timeline Tile.
 * @param {Model.TimedVisit} visit
 * @returns {string}
 */
export function lineKey({ identity, step }) {
  return `tile/timeline/visit/${step}/${identity}`;
}

/**
 * The key of a visit's part of the bar.
 * @param {Model.TimedVisit} visit
 * @returns {string}
 */
export function partKey({ identity, step }) {
  return `tile/timeline/bar/${step}/${identity}`;
}
//endregion

//region The time behind the Tiles
/** The steps that made what each KPI Tile counts, in the Tiles' order: on an issue's board, and on a tracking one. */
/** @type {Readonly<Record<"issue" | "tracking", Readonly<Record<string, readonly string[]>>>>} */
const TRACED = Object.freeze({
  issue: Object.freeze({
    rows: ["sizing", "research"],
    options: ["research"],
    verdicts: ["plan"],
    built: ["branch", "implementation"],
    reviews: ["qa", "remediation"],
  }),
  tracking: Object.freeze({
    rows: ["sizing", "research"],
    options: ["research", "architecture"],
    verdicts: ["architecture"],
    built: ["implementation"],
    reviews: [],
  }),
});

/**
 * What each KPI Tile is traced to: the time of the steps that made what it counts.
 * @param {Model.Timed} timed
 * @param {boolean} tracking
 * @returns {readonly Model.Tracing[]}  one per Tile, in their order
 */
export function tracingsOf(timed, tracking) {
  return Object.freeze(
    Object.entries(TRACED[tracking ? "tracking" : "issue"]).map(([tile, steps]) => {
      const visits = timed.visits.filter(({ step }) => steps.includes(step));
      const spans = visits.filter(({ seconds }) => seconds !== undefined);
      const visited = steps.filter((step) => visits.some((visit) => visit.step === step));
      const route = visits.find((visit) => visit.route !== undefined)?.route;
      const [part] = spans;
      const [line] = visits;
      const to = part === undefined ? line && lineKey(line) : partKey(part);
      return Object.freeze({
        tile,
        steps: Object.freeze([...steps]),
        words: (visited.length > 0 ? visited : steps).map((step) => stepName(step, route)).join(" + "),
        // The middle shade of its first step's family.
        tone: workTone(familyOf(steps[0] ?? ""), 50),
        ...(to === undefined ? {} : { to }),
        ...(part === undefined ? {} : { seconds: spans.reduce((sum, { seconds = 0 }) => sum + seconds, 0) }),
        approx: spans.some(({ approx }) => approx),
        running: visits.some(({ running }) => running),
        visits: visits.length,
      });
    }),
  );
}
//endregion
