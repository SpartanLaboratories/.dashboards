// Where an issue's board and its run stand, derived once for the displays that read it: the state of the board, the
// step it is at, what is at work and up next, the reviews and the route of a run, and what is true of a Row or a unit:
// its state, its verdict, what holds it back and how far its research is. Every function here is pure.
import { issueIdentity } from "../links.js";
import { AS_BUILT, known, namesOf } from "../looks.js";
import { verdictIn } from "../reviews.js";
import { RESEARCH_STATES, readingGoes, researchState } from "./states.js";
import { stepsOf } from "./steps.js";

/** @import { Named } from "../types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {keyof typeof AS_BUILT} RowState */

/** The steps of a run that waits. */
const WAITING = Object.freeze(["halted", "escalated"]);

/**
 * A list without its repeats, each entry at its first place: of the entries of one identity the first stands. An entry
 * with no identity is kept, whatever stands beside it.
 * @template T
 * @param {readonly T[]} entries
 * @param {(entry: T) => string | undefined} identity
 * @returns {readonly T[]}  frozen, in the order of the entries
 */
export function eachOnce(entries, identity) {
  /** @type {Set<string>} */
  const seen = new Set();
  return Object.freeze(
    entries.filter((entry) => {
      const name = identity(entry);
      if (name === undefined) {
        return true;
      }
      const isFirst = !seen.has(name);
      seen.add(name);
      return isFirst;
    }),
  );
}

//region The board
/**
 * The step a run stands at: while it waits, the one it goes back to, or else the one it came from; otherwise
 * its own.
 * @param {Model.Run} run
 * @returns {string | undefined}
 */
function stepAt(run) {
  return run.step !== undefined && WAITING.includes(run.step) ? (run.resume ?? run.last) : run.step;
}

/**
 * The columns a foundation has still to fill.
 * @param {Model.PlanBoard} model
 * @returns {readonly string[]}
 */
export function columnsToFill(model) {
  const { foundation, rows, tracking } = model;
  if (foundation === undefined || tracking) {
    return [];
  }
  return [
    ...(rows.length === 0 ? ["gap"] : []),
    ...(foundation.considered && rows.every(({ options }) => options.length === 0) ? ["considered"] : []),
  ];
}

/**
 * The state the head of the WIP Panel names.
 * @param {Pick<Model.Standing, "landed" | "closed" | "stopped" | "notStarted">} standing
 * @param {string | undefined} step  the run's own
 * @returns {Model.Standing["head"]}
 */
function headOf({ landed, closed, stopped, notStarted }, step) {
  if (landed) {
    return closed ? "closed" : "landed";
  }
  if (stopped) {
    return "cancelled";
  }
  if (step === "halted" || step === "escalated") {
    return step;
  }
  return notStarted ? "not-started" : "working";
}

/**
 * Whether the plan of an issue with units has landed: its board, its run or a unit that has started says so.
 * @param {Model.PlanBoard} model
 * @param {Model.Standing} standing
 * @returns {boolean}
 */
function hasPlanLanded(model, standing) {
  const { rows, run, status, tracking } = model;
  if (standing.landed || !tracking) {
    return standing.landed;
  }
  const { landing } = run;
  return (
    status === "building" ||
    standing.step === "implementation" ||
    landing?.pr !== undefined ||
    landing?.merge !== undefined ||
    rows.some((row) => {
      if (row.unit === undefined) {
        return false;
      }
      const isPrior = ["in-progress", "landed"].includes(row.unit.prior ?? "");
      return (rowState(row, standing) !== "pending" && !isPrior) || isNamed(row, run.current);
    })
  );
}

/**
 * Where a board stands.
 * @param {Model.PlanBoard} model
 * @returns {Model.Standing}
 */
export function standingOf(model) {
  const { branch, closed, run, status, tracking } = model;
  const landed = run.step === "landed" || status === "built";
  const stopped = run.step === "cancelled" || status === "abandoned";
  const over = landed || stopped;
  const step = landed ? "landed" : stepAt(run);
  const flags = {
    landed,
    closed: tracking && landed && closed !== undefined,
    stopped,
    notStarted: run.step === undefined && status === "planned",
  };
  /** @type {Model.Standing} */
  const standing = {
    ...flags,
    held: !over && run.step !== undefined && WAITING.includes(run.step),
    head: headOf(flags, run.step),
    ...(step === undefined ? {} : { step }),
    charging: !over && step === "plan",
    atWork: over ? [] : Object.freeze([...new Set([...run.current, ...columnsToFill(model)])]),
    oneBranch: tracking && run.line?.name === "one-branch",
    tracking,
    stages: run.stages,
  };
  const next =
    tracking && !over && run.next !== undefined
      ? model.rows.find(
          (row) =>
            row.id === run.next &&
            row.unit !== undefined &&
            !isAtWork(row, standing) &&
            rowState(row, standing) === "pending" &&
            !isLeftForLater(row, standing),
        )
      : undefined;
  const isMerged = standing.oneBranch ? landed : hasPlanLanded(model, standing);
  const into = (standing.oneBranch ? run.line?.into : undefined) ?? branch;
  const shown = branch === undefined || isMerged ? undefined : into;
  return Object.freeze({
    ...standing,
    ...(next === undefined ? {} : { next }),
    ...(shown === undefined ? {} : { branch: shown }),
  });
}
//endregion

//region A run and its reviews
/**
 * Where a run stands.
 * @param {Model.Run} run  the board's own, or a unit's mirror
 * @param {boolean} over  whether it has landed or was cancelled
 * @returns {Model.RunStanding}  one that is over waits for nothing, whatever its last step says
 */
export function runStandingOf(run, over) {
  const step = stepAt(run);
  const waits = !over && (run.step === "halted" || run.step === "escalated") ? run.step : undefined;
  const visits = run.history.find(([name]) => name === "remediation")?.[1] ?? [];
  const review = reviewsInOrder(run).findLast(isRefused);
  const answered = [run.remediation, review, visits.at(-1)?.remediation];
  const route = answered.find((fix) => fix?.route !== undefined)?.route;
  const pass = answered.find((fix) => fix?.pass !== undefined)?.pass;
  const isCancelled = run.step === "cancelled" || run.status === "abandoned";
  return Object.freeze({
    kind: isCancelled ? "cancelled" : (waits ?? "run"),
    ...(step === undefined ? {} : { step }),
    held: waits !== undefined,
    over,
    steps: stepsOf(run),
    context: Object.freeze({
      ...(route === undefined ? {} : { route }),
      ...(pass === undefined ? {} : { pass }),
    }),
  });
}

/**
 * The reviews the data of a run records, in the order of their numbers.
 * @param {Model.Run} run
 * @returns {readonly Model.RunReview[]}
 */
export function reviewsInOrder(run) {
  return run.qa.toSorted((first, second) => first.pass - second.pass);
}

/**
 * Whether a review requested changes.
 * @param {Model.RunReview} review
 * @returns {boolean}
 */
function isRefused(review) {
  return review.verdict === "changes-requested";
}

/**
 * The route that answers a review: the review's own, else the one of the fixes that answer it, now or in the history.
 * @param {Model.Run} run
 * @param {number} pass  the review's number
 * @returns {string | undefined}
 */
export function routeOf(run, pass) {
  const { history, qa, remediation } = run;
  const own = qa.find((review) => review.pass === pass)?.route;
  const now = remediation?.pass === undefined || remediation.pass === pass ? remediation?.route : undefined;
  const visits = history.find(([name]) => name === "remediation")?.[1] ?? [];
  const past = visits.find((visit) => visit.remediation?.pass === pass && visit.remediation.route !== undefined);
  return own ?? now ?? past?.remediation?.route;
}

// The review a stage of a fix names: Quality Review 2, or qa pass #2, anywhere in its name.
//language=RegExp
const NAMED_REVIEW = /\b(?:qa\s+pass|quality\s+review)\s+#?(\d+)\b/iu;

/**
 * The number of the review that runs now and that the data does not record until its verdict arrives.
 * @param {Model.Run} run
 * @param {number | undefined} last  the number of the last review it records
 * @returns {number | undefined}
 */
function runningPass(run, last) {
  const names = (run.remediation?.steps ?? [])
    .filter(({ state }) => state === "current")
    .map(({ name = "" }) => Number(NAMED_REVIEW.exec(name)?.[1]));
  const named = names.find((pass) => Number.isSafeInteger(pass) && pass > 0);
  switch (run.step) {
    case "qa":
      return named ?? (last ?? 0) + 1;
    case "remediation":
      return named;
    default:
      return undefined;
  }
}

/**
 * The reviews a run shows, in the order of their numbers: those its data records, then the one running now, or the last
 * one with whether its findings are fixed in place.
 * @param {Model.Run} run
 * @param {boolean} over  whether the run has landed or was cancelled
 * @returns {readonly (Model.RunReview & { readonly inPlace?: string })[]}
 */
export function reviewsShown(run, over) {
  const recorded = reviewsInOrder(run);
  const last = recorded.at(-1);
  if (recorded.some((review) => verdictIn(review, false) === "running") || last?.verdict === "approved") {
    return Object.freeze(recorded);
  }
  const pass = over ? undefined : runningPass(run, last?.pass);
  const most = run.qaMax ?? 0;
  // A qaMax of 0 is no limit.
  if (pass !== undefined && (most === 0 || pass <= most) && pass > (last?.pass ?? 0)) {
    return Object.freeze([...recorded, Object.freeze({ pass, verdict: "running", findings: [], severity: [] })]);
  }
  if (last === undefined || !isRefused(last) || routeOf(run, last.pass) !== "on-the-spot") {
    return Object.freeze(recorded);
  }
  const isFixing = !over && stepAt(run) === "remediation";
  return Object.freeze([...recorded.slice(0, -1), Object.freeze({ ...last, inPlace: isFixing ? "fixing" : "fixed" })]);
}
//endregion

//region Rows
/** The as-built states that stand whatever the run says. */
const SETTLED = Object.freeze(["dropped", "deferred", "complete", "landed"]);
/** How a statement of what was built stands to the plan, from the furthest. */
const ADAPTATIONS = Object.freeze(/** @type {const} */ (["deviated", "amended", "as-planned"]));
/** The as-built states of a unit that has landed. */
const LANDED = Object.freeze(["landed", ...ADAPTATIONS]);

/**
 * Whether a unit's state says it has landed.
 * @param {RowState} state
 * @returns {boolean}
 */
export function isLandedState(state) {
  return LANDED.includes(state);
}

/**
 * A Row's state: what its data records, else what its as-built statements say, and over both what the run is doing.
 * @param {Model.Row} row
 * @param {Model.Standing} standing
 * @returns {RowState}
 */
export function rowState(row, standing) {
  const stored = known(AS_BUILT, row.asBuilt?.state) ?? "pending";
  if (SETTLED.includes(stored)) {
    return stored;
  }
  const said = (row.asBuilt?.statements ?? []).map(({ state }) => ADAPTATIONS.find((name) => name === state));
  // A Row that is no unit takes the furthest of its statements' states, where every statement has one of these.
  const isSaid = row.unit === undefined && said.length > 0 && !said.includes(undefined);
  const recorded = (isSaid ? ADAPTATIONS.find((name) => said.includes(name)) : undefined) ?? stored;
  if (standing.landed || standing.stopped) {
    return recorded;
  }
  if (standing.tracking) {
    return recorded === "pending" && row.unit !== undefined && isAtWork(row, standing) ? "in-progress" : recorded;
  }
  const states = standing.stages.filter(({ rows }) => rows.includes(row.id)).map(({ state }) => state);
  if (states.includes("current")) {
    return "in-progress";
  }
  const done = states.filter((state) => state === "done").length;
  if (done === states.length) {
    return recorded;
  }
  return done > 0 ? "partially-built" : "pending";
}

/**
 * How a change settled an option: the first that names it.
 * @param {Model.Row} row
 * @param {Model.Option} option
 * @returns {Model.Settlement | undefined}  accepted for a change that does not say how; undefined where none
 *   names it
 */
export function settlementOf(row, option) {
  const change = row.asBuilt?.changes.find(({ settles }) => settles?.option === option.id);
  return change && Object.freeze({ verdict: change.settles?.verdict ?? "accepted", change });
}

/**
 * What a Row's verdict says to do.
 * @param {Model.Row} row
 * @returns {"leave" | "build" | undefined}  undefined while the verdict is not written
 */
export function verdictKind(row) {
  const { verdict } = row;
  if (verdict === undefined || (verdict.statements.length === 0 && verdict.summary === undefined)) {
    return undefined;
  }
  return verdict.kind === "leave" ? "leave" : "build";
}

/**
 * Whether a Row is left for later and nothing was built of it.
 * @param {Model.Row} row
 * @param {Model.Standing} standing
 * @returns {boolean}
 */
export function isLeftForLater(row, standing) {
  return verdictKind(row) === "leave" && !["deviated", ...SETTLED].includes(rowState(row, standing));
}

/**
 * Whether one of some addresses names a Row at work: <Row id>.<column>, and not <Row id>.units, which names a unit that
 * is being filed.
 * @param {Model.Row} row
 * @param {readonly string[]} addresses
 * @returns {boolean}
 */
function isNamed(row, addresses) {
  const own = `${row.id}.`;
  return addresses.some((address) => address.startsWith(own) && address !== `${own}units`);
}

/**
 * Whether a Row is at work.
 * @param {Model.Row} row
 * @param {Model.Standing} standing
 * @returns {boolean}
 */
export function isAtWork(row, standing) {
  return isNamed(row, standing.atWork);
}

/** The groups of an issue's Rows that have a place of their own, in their order. */
const GROUPS = Object.freeze(["Code", "Tests", "Documents", "Release", "Left for later"]);

/**
 * The Rows by their groups: an issue's with the known groups first, a tracking issue's in the order of its Rows.
 * @param {Model.PlanBoard} model
 * @returns {readonly (readonly [string | undefined, readonly Model.Row[]])[]}
 */
export function groupsOf({ rows, tracking }) {
  /** @type {Map<string | undefined, Model.Row[]>} */
  const groups = new Map();
  for (const row of rows) {
    const held = groups.get(row.group) ?? [];
    held.push(row);
    groups.set(row.group, held);
  }
  /** @param {string | undefined} name */
  const place = (name) => {
    const index = name === undefined ? -1 : GROUPS.indexOf(name);
    return index === -1 ? GROUPS.length : index;
  };
  return tracking ? [...groups] : [...groups].toSorted(([first], [second]) => place(first) - place(second));
}
//endregion

//region Units
/**
 * The mirror of a unit's run, while the unit is at work.
 * @param {Model.Row} row
 * @param {Model.Standing} standing
 * @returns {Model.Run | undefined}
 */
export function mirrorOf(row, standing) {
  return standing.tracking && isAtWork(row, standing) ? row.unit?.live : undefined;
}

/**
 * Whether what is read of a unit from its own repository says it is under way.
 * @param {Model.Row} row
 * @returns {boolean}
 */
export function isReadGoing(row) {
  const reading = row.unit?.reading;
  return reading !== undefined && readingGoes(reading);
}

/**
 * Whether a unit is at work: by the board's own run, by what is read of it, or by its state before that run.
 * @param {Model.Row} row
 * @param {Model.Standing} standing
 * @returns {boolean}
 */
export function isUnitAtWork(row, standing) {
  const state = rowState(row, standing);
  const isPrior = row.unit?.prior === "in-progress" && (state === "in-progress" || state === "complete");
  return isAtWork(row, standing) || (state === "pending" && isReadGoing(row)) || isPrior;
}

/**
 * What names a unit wherever another refers to it: its issue, or, while it has none, its number and its slug.
 * @param {Model.Row} row
 * @returns {Named}  its Row's id in the place of a slug it lacks
 */
export function nameOfUnit(row) {
  const { issue, unit, slug = row.id, ...named } = row.unit?.named ?? {};
  return issue === undefined
    ? Object.freeze({ ...(unit === undefined ? {} : { unit }), slug })
    : Object.freeze({ ...named, issue });
}

/**
 * The unit a reference names.
 * @param {Named} named
 * @param {Model.Board} board
 * @returns {Model.Resolved}  the reference as it is, with no Row, where it names no unit of the board
 */
export function unitNamed(named, board) {
  const { place, model } = board;
  /** @param {Named} one */
  const identity = ({ issue, repo }) => (issue === undefined ? undefined : issueIdentity(issue, repo, place.repo));
  const row = model.rows.find(({ unit }) => {
    if (unit === undefined) {
      return false;
    }
    return named.issue === undefined
      ? named.unit !== undefined && unit.n === named.unit
      : identity(unit.named) === identity(named);
  });
  return Object.freeze(row === undefined ? { named } : { named: nameOfUnit(row), row });
}

/**
 * Units as references name them, each once, at its first place.
 * @param {readonly Named[]} references
 * @param {Model.Board} board
 * @returns {readonly Model.Resolved[]}
 */
export function unitsNamed(references, board) {
  const units = references.map((named) => unitNamed(named, board));
  return eachOnce(units, ({ named, row }) =>
    row === undefined ? `${named.repo ?? ""}#${named.issue ?? ""}/${named.unit ?? ""}` : `row:${row.id}`,
  );
}

/**
 * What a unit still waits on, each once: a unit of the board that has landed, or was dropped and so never will, is left
 * out. A reference to a unit the board does not hold stays in, as nothing says that it has landed.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {readonly Model.Resolved[]}
 */
export function openBlockers(row, board) {
  return unitsNamed(row.unit?.blockedBy ?? [], board).filter(({ row: blocker }) => {
    const state = blocker === undefined ? undefined : rowState(blocker, board.standing);
    return state === undefined || (state !== "dropped" && !isLandedState(state));
  });
}

/**
 * What keeps a roadmap's unit from starting: the versions it waits for, and the units it comes after.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {{ readonly needs: readonly Model.Need[]; readonly after: readonly Model.Resolved[] } | undefined}
 *   undefined where nothing does, on a board that is no roadmap, and for a unit that has started
 */
export function heldBy(row, board) {
  const { model, standing } = board;
  const { reading, needs = [], after = [] } = row.unit ?? {};
  const isWaiting = rowState(row, standing) === "pending" && !isReadGoing(row) && reading?.status !== "landed";
  if (!model.spans || row.unit === undefined || !isWaiting) {
    return undefined;
  }
  const missing = needs.filter(({ out }) => !out);
  const before = unitsNamed(after, board).filter(({ row: other }) => {
    if (other === undefined || other === row) {
      return false;
    }
    const state = rowState(other, standing);
    return !isLandedState(state) && state !== "dropped" && other.unit?.reading?.status !== "landed";
  });
  return missing.length + before.length === 0 ? undefined : Object.freeze({ needs: missing, after: before });
}

/**
 * How far the research of a Row is: the least advanced state of the questions that bear on it.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {keyof typeof RESEARCH_STATES | undefined}  undefined where no question does, and on a board that landed or
 *   was stopped
 */
export function researchOf(row, board) {
  const { model, standing } = board;
  if (standing.landed || standing.stopped) {
    return undefined;
  }
  const states = model.run.questions.filter(({ rows }) => rows.includes(row.id)).map(researchState);
  return namesOf(RESEARCH_STATES).find((state) => states.includes(state));
}
//endregion
