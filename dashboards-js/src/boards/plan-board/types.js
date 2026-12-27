// The types of the issue board: the model of an issue's data, what a run and its history hold, a Row, and what is
// derived from them once for several displays. Types alone: the module exports no value. Every value of a model is
// frozen. A field the data leaves out is left out here too, and a list it leaves out is empty.

/** @import { WorkKind } from "../names.js" */
/** @import { Place } from "../parts.js" */
/** @import { Moment } from "../reading.js" */
/** @import { Verdict as ReviewVerdict } from "../reviews.js" */
/** @import { Tone } from "../../elements/types.js" */
/** @import { Blocked, Chain, Dependency, Named, Review, System } from "../types.js" */
/** @import { HEAD_STATES, RUN_KINDS } from "./states.js" */

//region The board
/**
 * An issue board as its data gives it: tracking, whether its issue is a tracking issue; spans, whether the data says
 * that its units stand in several repositories; and folder, the path of the board's own folder, which its addresses are
 * read from.
 * @typedef {{
 *   readonly repo: string;
 *   readonly issue: number;
 *   readonly folder: string;
 *   readonly tracking: boolean;
 *   readonly spans: boolean;
 *   readonly title?: string;
 *   readonly issueTitle?: string;
 *   readonly function?: string;
 *   readonly status?: string;
 *   readonly branch?: string;
 *   readonly sized?: Moment;
 *   readonly parent?: Related;
 *   readonly fixOf?: Related;
 *   readonly baseline?: Commit;
 *   readonly asBuilt?: Landed;
 *   readonly closed?: { readonly at?: Moment };
 *   readonly systems: readonly PlanSystem[];
 *   readonly links?: {
 *     readonly boards: readonly (readonly [string, string])[];
 *     readonly pages: readonly (readonly [string, string])[];
 *   };
 *   readonly issueBoards: readonly (readonly [number, string])[];
 *   readonly milestones: readonly Milestone[];
 *   readonly trail: readonly TrailLine[];
 *   readonly documents: readonly DocumentLink[];
 *   readonly foundation?: { readonly considered: boolean };
 *   readonly rows: readonly Row[];
 *   readonly run: Run;
 * }} PlanBoard
 */
/**
 * The issue this one is part of, or a fix to: board, the address of its board.
 * @typedef {Named & { readonly issue: number; readonly title?: string; readonly board?: string }} Related
 */
/**
 * A commit by its branch or tag, its hash and its day.
 * @typedef {{ readonly ref?: string; readonly sha?: string; readonly date?: Moment }} Commit
 */
/**
 * How the board's work landed: into, the branch it landed into where that is not the default one; landedWith, the other
 * issues its pull request closed; commits, those of its history; and approx, the bounds of visits that were worked out
 * after them.
 * @typedef {Commit & {
 *   readonly at?: Moment;
 *   readonly pr?: number;
 *   readonly merge?: string;
 *   readonly version?: string;
 *   readonly into?: string;
 *   readonly landedWith: readonly number[];
 *   readonly commits: readonly { readonly sha?: string; readonly at?: Moment; readonly step?: string }[];
 *   readonly approx: readonly {
 *     readonly step?: string;
 *     readonly visit?: number;
 *     readonly since?: Moment;
 *     readonly ended?: Moment;
 *     readonly source?: string;
 *   }[];
 * }} Landed
 */
/**
 * A system the issue touches, with the addresses of its board and its page.
 * @typedef {System & { readonly board?: string; readonly page?: string }} PlanSystem
 */
/**
 * A milestone: column, the column of the Rows it belongs to; label, its words; date, its day; ref, the address of
 * what it is of; and note, what is said of it.
 * @typedef {{
 *   readonly column?: string;
 *   readonly label?: string;
 *   readonly date?: Moment;
 *   readonly ref?: string;
 *   readonly note?: string;
 * }} Milestone
 */
/**
 * A line of the trail, the run's history in words.
 * @typedef {{ readonly date?: Moment; readonly label?: string; readonly ref?: string }} TrailLine
 */
/**
 * A document of the issue.
 * @typedef {{ readonly label?: string; readonly path?: string }} DocumentLink
 */
//endregion

//region A run
/**
 * What a run and a visit of its history both hold.
 * @typedef {{
 *   readonly interview: readonly Question[];
 *   readonly asked: readonly Question[];
 *   readonly questions: readonly Researched[];
 *   readonly research?: Research;
 *   readonly plan?: PlanStep;
 *   readonly architecture: readonly PlanStage[];
 *   readonly stages: readonly Stage[];
 *   readonly remediation?: Fix;
 *   readonly document: readonly FixStage[];
 *   readonly qa: readonly RunReview[];
 *   readonly open: readonly Point[];
 *   readonly branch?: string;
 *   readonly detail?: string;
 *   readonly units?: { readonly done: number; readonly total: number };
 *   readonly event?: { readonly name?: string; readonly at?: Moment; readonly note?: string };
 * }} Facts
 */
/**
 * A run: the step it is at, resume and last, the steps it goes back to and came from while it waits, and current, the
 * addresses at work. A unit's mirror alone has status, verdicts, deviations, rowNames, the names of its Rows by their
 * ids, and recon, its finished steps read back by their names.
 * @typedef {Facts & {
 *   readonly step?: string;
 *   readonly since?: Moment;
 *   readonly updated?: Moment;
 *   readonly steps: readonly string[];
 *   readonly current: readonly string[];
 *   readonly next?: string;
 *   readonly resume?: string;
 *   readonly last?: string;
 *   readonly waitingOn?: string;
 *   readonly qaMax?: number;
 *   readonly waitsOn: readonly Dependency[];
 *   readonly blocks: readonly Blocked[];
 *   readonly waits: readonly Stretch[];
 *   readonly outages: readonly Stretch[];
 *   readonly history: readonly (readonly [string, readonly PastVisit[]])[];
 *   readonly landing?: {
 *     readonly pr?: number;
 *     readonly merge?: string;
 *     readonly version?: string;
 *     readonly date?: Moment;
 *   };
 *   readonly line?: { readonly name?: string; readonly into?: string };
 *   readonly status?: string;
 *   readonly verdicts?: { readonly written: number; readonly total: number };
 *   readonly deviations?: number;
 *   readonly rowNames: readonly (readonly [string, string])[];
 *   readonly recon: readonly (readonly [string, Recon])[];
 * }} Run
 */
/**
 * A finished visit to a step: endedBy, the event that ended it; to, the step that followed; held, whether it ended on a
 * wait; and outage, why the run stopped where it was cut off.
 * @typedef {Facts & {
 *   readonly since?: Moment;
 *   readonly ended?: Moment;
 *   readonly endedBy?: string;
 *   readonly to?: string;
 *   readonly held: boolean;
 *   readonly outage?: string;
 * }} PastVisit
 */
/**
 * A finished step with no visit on record, read back from what the board holds.
 * @typedef {Facts & {
 *   readonly ended?: Moment;
 *   readonly sized?: Moment;
 *   readonly trail: readonly TrailLine[];
 *   readonly milestones: readonly Milestone[];
 *   readonly planStages: readonly PlanStage[];
 *   readonly archStages: readonly PlanStage[];
 * }} Recon
 */
/**
 * A stretch of time at a step in which the run waited or did not run.
 * @typedef {{ readonly step?: string; readonly since?: Moment; readonly ended?: Moment }} Stretch
 */
/**
 * A question put to the user.
 * @typedef {{
 *   readonly text: string;
 *   readonly options: readonly string[];
 *   readonly answer?: string;
 *   readonly asked?: Moment;
 *   readonly answered?: Moment;
 *   readonly step?: string;
 * }} Question
 */
/**
 * A research question, with the ids of the Rows it bears on.
 * @typedef {{
 *   readonly question: string;
 *   readonly rows: readonly string[];
 *   readonly findings?: string;
 *   readonly state?: string;
 *   readonly started?: Moment;
 *   readonly returned?: Moment;
 * }} Researched
 */
/**
 * The research: since, the moment each phase began; and nothing, whether no question needed any.
 * @typedef {{
 *   readonly phase?: string;
 *   readonly drafted?: number;
 *   readonly since: readonly (readonly [string, Moment])[];
 *   readonly nothing: boolean;
 * }} Research
 */
/**
 * The writing of the plan: from and against, what it is passed again from and against.
 * @typedef {{
 *   readonly state?: string;
 *   readonly from?: string;
 *   readonly pass?: number;
 *   readonly against?: string;
 *   readonly stages: readonly PlanStage[];
 * }} PlanStep
 */
/**
 * A stage of the plan or of an architecture: late, whether it was recorded after its time; rounds, the times it ran
 * before; and reopened, why it runs again.
 * @typedef {{
 *   readonly id: string;
 *   readonly state?: string;
 *   readonly started?: Moment;
 *   readonly finished?: Moment;
 *   readonly report?: string;
 *   readonly result?: string;
 *   readonly late: boolean;
 *   readonly rounds: readonly Round[];
 *   readonly reopened?: string;
 * }} PlanStage
 */
/**
 * An earlier time a stage ran.
 * @typedef {{
 *   readonly started?: Moment;
 *   readonly finished?: Moment;
 *   readonly report?: string;
 *   readonly result?: string;
 *   readonly reopened?: string;
 * }} Round
 */
/**
 * A stage of an implementation, with the ids of the Rows it builds.
 * @typedef {{
 *   readonly id?: string;
 *   readonly name?: string;
 *   readonly state?: string;
 *   readonly brief?: string;
 *   readonly kind?: string;
 *   readonly ref?: string;
 *   readonly rows: readonly string[];
 *   readonly started?: Moment;
 *   readonly finished?: Moment;
 *   readonly report?: string;
 *   readonly result?: string;
 *   readonly late: boolean;
 *   readonly steps: readonly Substage[];
 * }} Stage
 */
/**
 * A substage of a stage, or of another substage.
 * @typedef {{
 *   readonly id?: string;
 *   readonly name?: string;
 *   readonly state?: string;
 *   readonly finished?: Moment;
 *   readonly steps: readonly Substage[];
 * }} Substage
 */
/**
 * The fixes that answer a review: pass, the review's number.
 * @typedef {{
 *   readonly pass?: number;
 *   readonly route?: string;
 *   readonly steps: readonly FixStage[];
 * }} Fix
 */
/**
 * A stage of a fix, or of the Document step.
 * @typedef {{
 *   readonly id?: string;
 *   readonly name?: string;
 *   readonly state?: string;
 *   readonly started?: Moment;
 *   readonly finished?: Moment;
 *   readonly report?: string;
 *   readonly rounds: readonly Round[];
 *   readonly reopened?: string;
 * }} FixStage
 */
/**
 * A Quality Review of a run: report, the path of its test report.
 * @typedef {Review & {
 *   readonly date?: Moment;
 *   readonly at?: Moment;
 *   readonly note?: string;
 *   readonly report?: string;
 * }} RunReview
 */
/**
 * A point raised while the run went on.
 * @typedef {{
 *   readonly text: string;
 *   readonly raised?: string;
 *   readonly ref?: string;
 *   readonly resolved: boolean;
 * }} Point
 */
//endregion

//region Rows
/**
 * A Row: what is missing, what was considered, the verdict and what was built, and its unit on a tracking board.
 * @typedef {{
 *   readonly id: string;
 *   readonly group?: string;
 *   readonly name?: string;
 *   readonly system?: string;
 *   readonly where?: string;
 *   readonly gap?: Gap;
 *   readonly options: readonly Option[];
 *   readonly verdict?: Verdict;
 *   readonly asBuilt?: Built;
 *   readonly unit?: BoardUnit;
 * }} Row
 */
/**
 * What is missing.
 * @typedef {{
 *   readonly kind?: string;
 *   readonly summary?: string;
 *   readonly detail?: string;
 *   readonly evidence: readonly string[];
 *   readonly source?: string;
 *   readonly link?: string;
 * }} Gap
 */
/**
 * An option that was considered.
 * @typedef {{
 *   readonly id: string;
 *   readonly name?: string;
 *   readonly signature?: string;
 *   readonly summary?: string;
 *   readonly verdict?: string;
 *   readonly chosen: boolean;
 *   readonly why?: string;
 *   readonly wins?: string;
 *   readonly source?: string;
 *   readonly link?: string;
 * }} Option
 */
/**
 * What was decided: numbered, whether its statements are a numbered list; leaves, what it leaves undone.
 * @typedef {{
 *   readonly kind?: string;
 *   readonly numbered: boolean;
 *   readonly statements: readonly Statement[];
 *   readonly summary?: string;
 *   readonly defense?: string;
 *   readonly steps: readonly {
 *     readonly id?: string;
 *     readonly what?: string;
 *     readonly files: readonly string[];
 *     readonly check?: string;
 *     readonly link?: string;
 *   }[];
 *   readonly tests: readonly string[];
 *   readonly risks: readonly string[];
 *   readonly leaves: readonly string[];
 *   readonly source?: string;
 *   readonly link?: string;
 * }} Verdict
 */
/**
 * A sentence of a verdict or of what was built: refNumber, the numbered place it cites; excerpt, the words of the
 * section it cites.
 * @typedef {{
 *   readonly text: string;
 *   readonly state?: string;
 *   readonly ref?: string;
 *   readonly label?: string;
 *   readonly refNumber?: { readonly ref?: string; readonly label?: string; readonly from?: string };
 *   readonly excerpt?: {
 *     readonly ref?: string;
 *     readonly heading?: string;
 *     readonly paragraph?: string;
 *   };
 * }} Statement
 */
/**
 * What was built.
 * @typedef {{
 *   readonly state?: string;
 *   readonly statements: readonly Statement[];
 *   readonly summary?: string;
 *   readonly changes: readonly Change[];
 *   readonly files: readonly string[];
 *   readonly tests?: string;
 *   readonly commits: readonly string[];
 *   readonly verified?: string;
 *   readonly issue?: Named;
 *   readonly into?: string;
 *   readonly pr?: number;
 *   readonly merge?: string;
 *   readonly link?: string;
 * }} Built
 */
/**
 * A difference between the verdict and what was built: settles, the option it settles and how.
 * @typedef {{
 *   readonly what?: string;
 *   readonly why?: string;
 *   readonly when?: string;
 *   readonly ref?: string;
 *   readonly link?: string;
 *   readonly settles?: { readonly option?: string; readonly verdict?: string };
 * }} Change
 */
/**
 * A unit of a tracking issue: named, what names it; live, the mirror of its run; prior, its state before the board's
 * own run; needs and after, what a roadmap's unit waits for.
 * @typedef {{
 *   readonly n?: number;
 *   readonly slug?: string;
 *   readonly named: Named;
 *   readonly blockedBy: readonly Named[];
 *   readonly versions?: string;
 *   readonly branch?: string;
 *   readonly folder?: string;
 *   readonly board?: string;
 *   readonly live?: Run;
 *   readonly landing?: {
 *     readonly pr?: number;
 *     readonly merge?: string;
 *     readonly into?: string;
 *     readonly landedWith: readonly number[];
 *   };
 *   readonly prior?: string;
 *   readonly reading?: Reading;
 *   readonly needs: readonly Need[];
 *   readonly after: readonly Named[];
 *   readonly dump?: Dump;
 * }} BoardUnit
 */
/**
 * A version of an artifact a unit waits for: out, whether it is published.
 * @typedef {{
 *   readonly from?: Named;
 *   readonly artifact?: string;
 *   readonly version?: string;
 *   readonly out: boolean;
 * }} Need
 */
/**
 * What is read of a unit of another repository from its board there: unread, that nothing is; asOf, when it was read.
 * @typedef {{
 *   readonly unread: boolean;
 *   readonly status?: string;
 *   readonly step?: string;
 *   readonly board?: string;
 *   readonly asOf?: Moment;
 *   readonly chain?: { readonly landed: number; readonly total: number; readonly started: boolean };
 * }} Reading
 */
/**
 * The change of a unit's API dump: lines, classes and members before and after, and those added and removed.
 * @typedef {{
 *   readonly merge?: string;
 *   readonly dumps: number;
 *   readonly changed: boolean;
 *   readonly lines: readonly [number, number];
 *   readonly classes: readonly [number, number];
 *   readonly members: readonly [number, number];
 *   readonly added: { readonly classes: number; readonly members: number };
 *   readonly removed: { readonly classes: number; readonly members: number };
 * }} Dump
 */
//endregion

//region What is derived
/**
 * A board with what is derived from it once.
 * @typedef {{
 *   readonly model: PlanBoard;
 *   readonly standing: Standing;
 *   readonly place: Place;
 *   readonly refs: References;
 *   readonly chain?: UnitChain;
 * }} Board
 */
/**
 * What the displays of one run are drawn from: base, the key they stand below; and unit, the Row of the unit the run is
 * of, where it is not the board's own.
 * @typedef {{
 *   readonly base: string;
 *   readonly run: Run;
 *   readonly standing: RunStanding;
 *   readonly refs: References;
 *   readonly board: Board;
 *   readonly unit?: Row;
 * }} Scope
 */
/**
 * Where the addresses of a board, or of a unit's mirror, are read from.
 * @typedef {{ readonly repo: string; readonly folder: string; readonly place: Place }} References
 */
/**
 * Where a board stands: head, its state; step, the step its run stands at; charging, whether its verdicts are being
 * written; atWork, the addresses at work; next, the unit up next; oneBranch, whether its units land into one branch;
 * tracking, whether it has units; stages, those of its run, which say what is built; and branch, the branch not merged
 * yet.
 * @typedef {{
 *   readonly landed: boolean;
 *   readonly closed: boolean;
 *   readonly stopped: boolean;
 *   readonly notStarted: boolean;
 *   readonly held: boolean;
 *   readonly head: keyof typeof HEAD_STATES;
 *   readonly step?: string;
 *   readonly charging: boolean;
 *   readonly atWork: readonly string[];
 *   readonly next?: Row;
 *   readonly oneBranch: boolean;
 *   readonly tracking: boolean;
 *   readonly stages: readonly Stage[];
 *   readonly branch?: string;
 * }} Standing
 */
/**
 * Where a run stands: over, whether it landed or was cancelled; and context, the route and the review of its fix step.
 * @typedef {{
 *   readonly kind: keyof typeof RUN_KINDS;
 *   readonly step?: string;
 *   readonly held: boolean;
 *   readonly over: boolean;
 *   readonly steps: readonly string[];
 *   readonly context: { readonly route?: string; readonly pass?: number };
 * }} RunStanding
 */
/**
 * A unit that a reference names, with its Row where it is one of the board.
 * @typedef {{ readonly named: Named; readonly row?: Row }} Resolved
 */
/**
 * How a change settled an option that was left open.
 * @typedef {{ readonly verdict: string; readonly change: Change }} Settlement
 */
/**
 * The units of a tracking issue: counted, those its total counts, in landing order.
 * @typedef {Chain & { readonly counted: readonly Row[] }} UnitChain
 */
/**
 * A finished step, with its visits or read back.
 * @typedef {{ readonly step: string; readonly visits: readonly Visited[] }
 *   | { readonly step: string; readonly recorded: Recon }} Finished
 */
/**
 * A finished visit with its identity among those of its step and its words: account, what it did, and end, how it
 * ended.
 * @typedef {{
 *   readonly visit: PastVisit;
 *   readonly identity: string;
 *   readonly name: string;
 *   readonly account?: string;
 *   readonly end?: string;
 *   readonly verdict?: ReviewVerdict;
 * }} Visited
 */
/**
 * A file or a folder of a file tree: path, the path down to it; count, the files at and below it.
 * @typedef {{
 *   readonly level: "module" | "set" | "folder" | "file";
 *   readonly name: string;
 *   readonly path: string;
 *   readonly count: number;
 *   readonly kids: readonly FileNode[];
 * }} FileNode
 */
/**
 * One end of a visit, in whole seconds from 1970, and how it is known: clamped, whether it was moved past a recorded
 * time; merge, whether it is the merge.
 * @typedef {{
 *   readonly at: number;
 *   readonly how: "exact" | "approx" | "by" | "now";
 *   readonly clamped: boolean;
 *   readonly merge: boolean;
 * }} Bound
 */
/**
 * A visit with its times: disordered, whether its bounds stand in the wrong order; approx, whether its length is only
 * about right; and day, the day of its first bound where neither names an instant.
 * @typedef {{
 *   readonly step: string;
 *   readonly pass?: number;
 *   readonly route?: string;
 *   readonly label: string;
 *   readonly identity: string;
 *   readonly family: WorkKind;
 *   readonly shade: number;
 *   readonly start?: Bound;
 *   readonly end?: Bound;
 *   readonly seconds?: number;
 *   readonly disordered: boolean;
 *   readonly approx: boolean;
 *   readonly running: boolean;
 *   readonly day?: number;
 * }} TimedVisit
 */
/**
 * The visits of a run in their order, and the steps left out for want of a time.
 * @typedef {{ readonly visits: readonly TimedVisit[]; readonly left: readonly string[] }} Timed
 */
/**
 * What a Tile is traced to: the steps it comes from, in words and with their time, and to, the key of the part of the
 * bar.
 * @typedef {{
 *   readonly tile: string;
 *   readonly steps: readonly string[];
 *   readonly words: string;
 *   readonly tone: Tone;
 *   readonly to?: string;
 *   readonly seconds?: number;
 *   readonly approx: boolean;
 *   readonly running: boolean;
 *   readonly visits: number;
 * }} Tracing
 */
//endregion

export {};
