// The types of the issue board: the model of an issue's data, what a run and its history hold, a Row, the consequences,
// the test classes and the lines by folder, and what is derived from them once for several displays. Types alone: the
// module exports no value. Every value of a model is frozen. A field the data leaves out is left out here too, and a
// list it leaves out is empty, but for `other` of the tests and `runs` of a unit, which stay left out.

/** @import { WorkKind } from "../names.js" */
/** @import { Place } from "../parts.js" */
/** @import { Moment } from "../reading.js" */
/** @import { Verdict as ReviewVerdict } from "../reviews.js" */
/** @import { Tone } from "../../elements/types.js" */
/** @import { Blocked, Chain, Dependency, Named, Review, Run as RunRecord, System } from "../types.js" */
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
 *     readonly boards: Pairs<string>;
 *     readonly pages: Pairs<string>;
 *     readonly repoBoard?: string;
 *     readonly repoPage?: string;
 *     readonly workBoard?: string;
 *   };
 *   readonly issueBoards: readonly (readonly [number, string])[];
 *   readonly milestones: readonly Milestone[];
 *   readonly trail: readonly PhasedLine[];
 *   readonly documents: readonly DocumentLink[];
 *   readonly foundation?: { readonly considered: boolean };
 *   readonly rows: readonly Row[];
 *   readonly run: Run;
 *   readonly impact?: Impact;
 *   readonly tests?: Tests;
 *   readonly roadmap?: Roadmap;
 *   readonly followUps: readonly FollowUp[];
 *   readonly notes: Pairs<readonly NoteEntry[]>;
 * }} PlanBoard
 */
/**
 * The entries of an object of the data whose names are its own, as pairs in the order of the names' code units.
 * @template T
 * @typedef {readonly (readonly [string, T])[]} Pairs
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
 * issues its pull request closed; commits, those of its history; approx, the bounds of visits that were worked out
 * after them; and footprint, the lines the change touched, folder by folder.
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
 *   readonly footprint?: Footprint;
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
 * A line of the board's own trail: phase, the phase of the work the data files it under, which places no line.
 * @typedef {TrailLine & { readonly phase?: string }} PhasedLine
 */
/**
 * A document of the issue: note, what is said of it.
 * @typedef {{ readonly label?: string; readonly path?: string; readonly note?: string }} DocumentLink
 */
/**
 * The roadmap a board's issue is part of: issue, the roadmap's own; asOf, when it was read; and its items.
 * @typedef {{
 *   readonly issue: number;
 *   readonly title?: string;
 *   readonly asOf?: Moment;
 *   readonly items: readonly RoadmapItem[];
 * }} Roadmap
 */
/**
 * An item of a roadmap: repo, its repository where that is another than the board's; ref, the address of what it
 * leads to; and section, the heading of the roadmap it stands under.
 * @typedef {{
 *   readonly issue: number;
 *   readonly repo?: string;
 *   readonly title?: string;
 *   readonly state?: string;
 *   readonly stateReason?: string;
 *   readonly ref?: string;
 *   readonly section?: string;
 * }} RoadmapItem
 */
/**
 * A follow-up or a related issue: an issue, with its repository where that is another than the board's, or what is
 * named or noted of one that is not filed.
 * @typedef {{
 *   readonly issue?: number;
 *   readonly repo?: string;
 *   readonly title?: string;
 *   readonly note?: string;
 *   readonly name?: string;
 * }} FollowUp
 */
/**
 * An entry of a note: what it says, and when it was written.
 * @typedef {{ readonly what: string; readonly when?: Moment }} NoteEntry
 */
//endregion

//region The consequences
/**
 * The consequences of a change: reconciled, whether they are those of the build and not the plan's; none, what is said
 * where there are none; its four sections; changes, how they changed from the plan's; units, those of a tracking
 * issue's units; and dump, what the ABI dumps say.
 * @typedef {{
 *   readonly reconciled: boolean;
 *   readonly summary?: string;
 *   readonly none?: string;
 *   readonly source?: string;
 *   readonly link?: string;
 *   readonly release?: Release;
 *   readonly downstream: readonly Party[];
 *   readonly adaptation: readonly Adaptation[];
 *   readonly api: readonly ApiChange[];
 *   readonly conversion: readonly Migration[];
 *   readonly changes: readonly ImpactChange[];
 *   readonly units: readonly UnitImpact[];
 *   readonly dump?: AbiDumps;
 * }} Impact
 */
/**
 * The release a change asks for: bump, how the version moves; unreleased, that no version was released yet;
 * nothingPublished, that the change publishes nothing; rides, the release it goes out with; and first, the first
 * release of what it adds.
 * @typedef {{
 *   readonly bump?: string;
 *   readonly version?: string;
 *   readonly note?: string;
 *   readonly unreleased: boolean;
 *   readonly nothingPublished: boolean;
 *   readonly rides?: string;
 *   readonly first?: string;
 * }} Release
 */
/**
 * What every entry of the consequences may carry: system, the slug of the system it is of; compat, how compatible the
 * data says it is.
 * @typedef {{
 *   readonly system?: string;
 *   readonly summary?: string;
 *   readonly link?: string;
 *   readonly compat?: string;
 * }} Effect
 */
/**
 * Who feels a change downstream: who, its name; kind, what kind of party it is; and effect, what it sees.
 * @typedef {Effect & { readonly who?: string; readonly kind?: string; readonly effect?: string }} Party
 */
/**
 * What a party has to do: need, how far it must.
 * @typedef {Effect & { readonly who?: string; readonly need?: string }} Adaptation
 */
/**
 * A change of the public surface: tier, the tier of what is called; extendTier, the tier of what is implemented.
 * @typedef {Effect & {
 *   readonly surface?: string;
 *   readonly change?: string;
 *   readonly tier?: string;
 *   readonly extendTier?: string;
 * }} ApiChange
 */
/**
 * A step of the conversion.
 * @typedef {{ readonly what?: string; readonly link?: string; readonly compat?: string }} Migration
 */
/**
 * A change of the consequences from the plan's: entry, the entry it names, <section>.<n> from 0; unit, the Row of the
 * unit it is of; and none, that it records that nothing changed.
 * @typedef {{
 *   readonly what?: string;
 *   readonly why?: string;
 *   readonly when?: string;
 *   readonly ref?: string;
 *   readonly system?: string;
 *   readonly entry?: string;
 *   readonly unit?: string;
 *   readonly none: boolean;
 * }} ImpactChange
 */
/**
 * The consequences of one unit of a tracking issue: unit, its Row's id.
 * @typedef {{
 *   readonly unit?: string;
 *   readonly reconciled: boolean;
 *   readonly summary?: string;
 *   readonly compat?: string;
 *   readonly source?: string;
 *   readonly link?: string;
 *   readonly release?: Release;
 *   readonly changes: readonly ImpactChange[];
 * }} UnitImpact
 */
/**
 * What the ABI dumps say of a change: base and merge, the commits they were read at.
 * @typedef {{ readonly base?: string; readonly merge?: string; readonly dumps: readonly AbiDump[] }} AbiDumps
 */
/**
 * The figures of an ABI dump at one commit.
 * @typedef {{ readonly lines: number; readonly classes: number; readonly members: number }} DumpFigures
 */
/**
 * How one ABI dump changed: classes.added, the names of its new classes; addedKinds, how many of them are of each
 * kind; seams, its new interfaces and abstract classes; and moved, what came in from and went out to another dump.
 * @typedef {{
 *   readonly path?: string;
 *   readonly changed: boolean;
 *   readonly before: DumpFigures;
 *   readonly after: DumpFigures;
 *   readonly classes: { readonly added: readonly string[]; readonly removed: number };
 *   readonly members: { readonly added: number; readonly removed: number };
 *   readonly addedKinds: Pairs<number>;
 *   readonly seams: readonly Seam[];
 *   readonly moved: { readonly in: readonly Move[]; readonly out: readonly Move[] };
 * }} AbiDump
 */
/**
 * An interface or an abstract class new in a dump: implementations, the classes that supply it, nested in it or not,
 * new or not; takenBy and returnedBy, the members that take and give it.
 * @typedef {{
 *   readonly name: string;
 *   readonly kind?: string;
 *   readonly members: number;
 *   readonly implementations: readonly {
 *     readonly name: string;
 *     readonly nested: boolean;
 *     readonly isNew: boolean;
 *   }[];
 *   readonly takenBy: readonly string[];
 *   readonly returnedBy: readonly string[];
 * }} Seam
 */
/**
 * What moved between two dumps: path, the other dump's.
 * @typedef {{ readonly path?: string; readonly classes: number; readonly members: number }} Move
 */
//endregion

//region The test classes
/**
 * The test classes of a change: those it added, amended and found relevant; other, every other test, counted by module
 * and by test set; and rowNames, the names of the Rows of a unit's own board, by their ids.
 * @typedef {{
 *   readonly added: readonly TestClass[];
 *   readonly amended: readonly TestClass[];
 *   readonly relevant: readonly TestClass[];
 *   readonly other?: Pairs<Pairs<{ readonly classes: number; readonly tests?: number }>>;
 *   readonly rowNames: Pairs<string>;
 * }} Tests
 */
/**
 * A test class: testLevel, the older code of its test set; tests, how many tests it holds; rows, the ids of the Rows it
 * is linked to; and result, how its latest run ended.
 * @typedef {{
 *   readonly name: string;
 *   readonly module?: string;
 *   readonly path?: string;
 *   readonly stage?: string;
 *   readonly testSet?: string;
 *   readonly testLevel?: string;
 *   readonly tests?: number;
 *   readonly rows: readonly string[];
 *   readonly result?: TestResult;
 * }} TestClass
 */
/**
 * How a test class's latest run ended: pass, the review that ran it; at, when.
 * @typedef {{
 *   readonly state?: string;
 *   readonly passed?: number;
 *   readonly failed?: number;
 *   readonly skipped?: number;
 *   readonly pass?: number;
 *   readonly at?: Moment;
 *   readonly note?: string;
 * }} TestResult
 */
//endregion

//region The lines by folder
/**
 * The lines a change touched, folder by folder: base and merge, the commits they were read between; totals, with
 * those of each kind of file; tree, the top folders; largest, the largest files; and rest, the files that are not
 * named.
 * @typedef {{
 *   readonly base?: string;
 *   readonly merge?: string;
 *   readonly totals: Lines & { readonly byKind: Pairs<Lines> };
 *   readonly tree: readonly Folder[];
 *   readonly largest: readonly ChangedFile[];
 *   readonly rest: Lines;
 * }} Footprint
 */
/**
 * Files changed, and the lines added and removed in them.
 * @typedef {{ readonly files: number; readonly add: number; readonly del: number }} Lines
 */
/**
 * A folder a change touched: path, down to it, with its '/'; kinds, its lines by kind of file; system, the slug of the
 * one system that owns it; systems, how many own it; and children, the folders in it.
 * @typedef {Lines & {
 *   readonly path: string;
 *   readonly kinds: Pairs<number>;
 *   readonly system?: string;
 *   readonly systems?: number;
 *   readonly children: readonly Folder[];
 * }} Folder
 */
/**
 * A file a change touched: binary, whether its lines are not counted.
 * @typedef {{
 *   readonly path: string;
 *   readonly add: number;
 *   readonly del: number;
 *   readonly binary: boolean;
 *   readonly kind?: string;
 *   readonly system?: string;
 * }} ChangedFile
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
 * own run; needs and after, what a roadmap's unit waits for; run, the record of its run; runs, the records of its own
 * units' runs, which stands for a unit that is itself a tracking issue; tests, its test classes; and dates, the days
 * it was filed and landed.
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
 *   readonly run?: RunRecord;
 *   readonly runs?: readonly { readonly issue: number; readonly run: RunRecord }[];
 *   readonly tests?: Tests;
 *   readonly dates?: { readonly created?: Moment; readonly landed?: Moment };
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
 * What is read of a unit of another repository from its board there: unread, that nothing is; asOf, when it was read;
 * created and landed, the days it was filed and landed.
 * @typedef {{
 *   readonly unread: boolean;
 *   readonly status?: string;
 *   readonly step?: string;
 *   readonly board?: string;
 *   readonly asOf?: Moment;
 *   readonly chain?: { readonly landed: number; readonly total: number; readonly started: boolean };
 *   readonly created?: Moment;
 *   readonly landed?: Moment;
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
 * A board with what is derived from it once: weighed, what its consequences come to, where it records any; classes,
 * its test classes, the lists empty where none is recorded; and lines, the lines its change touched, folder by folder,
 * on an issue's board whose record holds them.
 * @typedef {{
 *   readonly model: PlanBoard;
 *   readonly standing: Standing;
 *   readonly place: Place;
 *   readonly refs: References;
 *   readonly chain?: UnitChain;
 *   readonly weighed?: Weighed;
 *   readonly classes: Classes;
 *   readonly lines?: Lined;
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
 * How compatible an entry of the consequences is.
 * @typedef {"breaking" | "notable" | "compatible"} Compatibility
 */
/**
 * A release whose bump the board knows.
 * @typedef {Release & { readonly bump: "none" | "fix" | "feat" | "major" }} KnownRelease
 */
/**
 * What the consequences of a board come to: release, the release they ask for, where its bump is known; movesNothing,
 * that no version moves because nobody downstream would see a difference; its four sections, each entry weighed;
 * reconciliation, how far they are reconciled with what was built; changes, those from the plan's that are drawn; and
 * units, the consequences of each unit by its Row's id.
 * @typedef {{
 *   readonly impact: Impact;
 *   readonly release?: KnownRelease;
 *   readonly movesNothing: boolean;
 *   readonly sections: {
 *     readonly downstream: readonly WeighedEntry[];
 *     readonly adaptation: readonly WeighedEntry[];
 *     readonly api: readonly WeighedEntry[];
 *     readonly conversion: readonly WeighedEntry[];
 *   };
 *   readonly reconciliation: Reconciliation;
 *   readonly changes: readonly WeighedChange[];
 *   readonly units: ReadonlyMap<string, UnitImpact>;
 * }} Weighed
 */
/**
 * An entry of the consequences as it is drawn: its section, its number in the data's list from 1, the name it goes by,
 * Entry and its number where the data gives none, and Step and its number for a step of the conversion, which has no
 * system, how compatible it is, and the board's system of its slug.
 * @typedef {{
 *   readonly section: keyof Weighed["sections"];
 *   readonly n: number;
 *   readonly name: string;
 *   readonly entry: Effect;
 *   readonly compat: Compatibility;
 *   readonly system?: PlanSystem;
 * }} WeighedEntry
 */
/**
 * A change of the consequences as it is drawn: its number in the data's list from 1, the entry it names, the Row of
 * the unit it is of, and its own system, else its entry's.
 * @typedef {{
 *   readonly n: number;
 *   readonly change: ImpactChange;
 *   readonly entry?: WeighedEntry;
 *   readonly row?: Row;
 *   readonly system?: PlanSystem;
 * }} WeighedChange
 */
/**
 * How far the consequences are reconciled: landed and total, the units landed and counted; unchanged, the counted
 * units a recorded "no change" names; and missing, the counted units landed since the board began that no change
 * names.
 * @typedef {{
 *   readonly state: "planned" | "partial" | "as-built";
 *   readonly landed: number;
 *   readonly total: number;
 *   readonly unchanged: readonly Row[];
 *   readonly missing: readonly Row[];
 * }} Reconciliation
 */
/**
 * The name of a test set, none for no test set.
 * @typedef {"gating" | "component" | "integration" | "deterministic" | "e2e" | "nonfunctional" | "uat" | "none"
 * } TestSetName
 */
/**
 * How a test class's latest run ended.
 * @typedef {"passed" | "failed" | "skipped" | "not-run"} TestOutcome
 */
/**
 * A test class as it is drawn: list, the list it stands in; unit, on a tracking board, the Row of the unit it is of;
 * set, its test set; short and folder, its name without what stands before it, and that; outcome, how its latest run
 * ended; identity, what it is known by within its list, as a key holds it; and linked, the ids of the Rows of the board
 * it is linked to.
 * @typedef {{
 *   readonly list: "added" | "amended" | "relevant";
 *   readonly item: TestClass;
 *   readonly unit?: Row;
 *   readonly set: TestSetName;
 *   readonly short: string;
 *   readonly folder?: string;
 *   readonly outcome: TestOutcome;
 *   readonly identity: string;
 *   readonly linked: readonly string[];
 * }} Classed
 */
/**
 * The test classes of a board: each list with a class once; each, every class once over the three lists, in the first
 * that has it; and byRow, those of each linked to a Row, by the Row's id.
 * @typedef {{
 *   readonly added: readonly Classed[];
 *   readonly amended: readonly Classed[];
 *   readonly relevant: readonly Classed[];
 *   readonly each: readonly Classed[];
 *   readonly byRow: ReadonlyMap<string, readonly Classed[]>;
 * }} Classes
 */
/**
 * The lines a change touched as they are drawn: record, the data's; root, the repository as a folder, its folders
 * those of the record, each path once, and the files at its root as one more, ./; folders, every folder by its path;
 * files, the largest files, each path once; reach, what each Row's references found, by the Row's id; and byFolder and
 * byFile, the ids of the Rows that reach a folder and a file, in the order of the board's Rows.
 * @typedef {{
 *   readonly record: Footprint;
 *   readonly root: Folder;
 *   readonly folders: ReadonlyMap<string, Folder>;
 *   readonly files: readonly ChangedFile[];
 *   readonly reach: ReadonlyMap<string, readonly Reached[]>;
 *   readonly byFolder: ReadonlyMap<string, readonly string[]>;
 *   readonly byFile: ReadonlyMap<string, readonly string[]>;
 * }} Lined
 */
/**
 * What a reference of a Row found in the change: reference, as it is written; how, what gave it; file, the file among
 * the largest it found; folder, the deepest folder the record keeps that holds it; and changed, whether the change
 * touched it: a class it added or amended, or a file found.
 * @typedef {{
 *   readonly reference: string;
 *   readonly how: "linked test class" | "gap evidence";
 *   readonly file?: string;
 *   readonly folder?: string;
 *   readonly changed: boolean;
 * }} Reached
 */
/**
 * A folder as it is shown among those of the folder it stands in: folder, the folder itself, or the deepest of those
 * it is drawn as one with; label, its name below the folder it stands in, with those of the folders drawn as one with
 * it; lines, its lines of the kinds counted; own, those of its own files; and folders, those shown in it.
 * @typedef {{
 *   readonly folder: Folder;
 *   readonly label: string;
 *   readonly lines: number;
 *   readonly own: number;
 *   readonly folders: readonly Shown[];
 * }} Shown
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
