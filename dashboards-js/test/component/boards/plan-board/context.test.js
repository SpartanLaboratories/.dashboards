// Holds src/boards/plan-board/context.js: the Cards of the Context and where each stands, what the roadmap's Card
// says by the board it is on, an item's state and which item is the board's own, the follow-ups by what names them,
// the order of the trail, what opens the repository's two boards, the documents and the notes.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { contextPanel } from "../../../../src/boards/plan-board/context.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { FOLDER, boardOf } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/** @param {object} [fields]  the board's */
const panelOf = (fields = {}) => contextPanel(boardOf(fields));

/** @param {BoardElement} panel  @returns the keys of the Cards, without what they all begin with */
const cards = (panel) => keys(at("context/cards", panel)).map((key) => key.slice("context/".length));

/** @param {BoardElement} panel @param {string} key  @returns each element a Card or a line holds, as its key's end */
const partsOf = (panel, key) => keys(at(key, panel)).map((held) => held.slice(key.length));

/** @param {BoardElement} panel @param {string} key  @returns what an element opens, in a few words */
function opened(panel, key) {
  const { action } = at(key, panel);
  switch (action?.kind) {
    case undefined:
      return "nothing";
    case "openBoard":
      return `board ${action.board}`;
    case "openFile":
      return `file ${action.path}`;
    case "openLink":
      return `link ${action.href}`;
    default:
      return action?.kind ?? "";
  }
}

describe("src/boards/plan-board/context.js", () => {
  it("says what stands where there is no roadmap", () => {
    // An issue with no parent: no roadmap item claims it, and both of the repository's boards show the roadmap.
    const alone = panelOf({ issue: 7 });
    assert.deepEqual([alone.kind, alone.key, alone.text], ["Panel", "context", "Context"]);
    assert.deepEqual(keys(alone), ["context/cards"]);
    const grid = at("context/cards", alone);
    assert.deepEqual("place" in grid ? grid.place : undefined, { kind: "grid", columns: 3 });
    assert.deepEqual(cards(alone), ["roadmap", "follow-ups", "trail", "documents"]);
    assert.deepEqual(
      cards(alone).map((card) => {
        const drawn = at(`context/${card}`, alone);
        return [drawn.kind, "text" in drawn ? drawn.text : ""];
      }),
      [
        ["Card", "Roadmap"],
        ["Card", "Follow-ups and related issues"],
        ["Card", "Trail"],
        ["Card", "Plans and documents"],
      ],
    );
    const words = "context/roadmap/words";
    assert.deepEqual(partsOf(alone, "context/roadmap"), ["/words"]);
    assert.deepEqual(partsOf(alone, words), ["/before", "/work-board", "/middle", "/state-board", "/after"]);
    assert.deepEqual(lines(at(words, alone)), [
      "No roadmap item claims #7: it has no tracking parent. The",
      "repository work board",
      "and the",
      "repository state board",
      "show the roadmap.",
    ]);
    assert.deepEqual(
      [opened(alone, `${words}/work-board`), opened(alone, `${words}/state-board`)],
      ["board o/r/docs/plans/board.json", "file docs/dashboards/index.html"],
    );
    // An issue with a parent: its tracking board lists its roadmap item, and the work board the roadmap.
    const unit = panelOf({ issue: 7, parent: { issue: "o/lib#9", title: "Parent" } });
    assert.deepEqual(partsOf(unit, words), ["/before", "/parent", "/middle", "/work-board", "/after"]);
    assert.deepEqual(lines(at(words, unit)), [
      "#7 is a unit of the tracking issue",
      "lib#9",
      ": its tracking board lists its roadmap item and units, and the",
      "repository work board",
      "the roadmap.",
    ]);
    assert.equal(at(`${words}/parent`, unit).kind, "Chip");
    assert.equal(opened(unit, `${words}/work-board`), "board o/r/docs/plans/board.json");
    // A tracking issue's board: its units, whatever parent or roadmap it has; and with no unit, why.
    const live = { step: "halted", resume: "plan" };
    const rows = [
      { id: "a", name: "First `x`", unit: { n: 1, issue: 5 }, asBuilt: { state: "landed" } },
      { id: "b", unit: { n: 2, live } },
      { id: "c", name: "Third", unit: { issue: "o/lib#7" } },
      { id: "d" },
    ];
    const wip = { step: "implementation", current: ["b.built"], next: "c", updated: "2027-01-05T10:00:00Z" };
    const tracking = panelOf({ kind: "tracking", issue: 7, parent: { issue: 9 }, rows, wip });
    assert.deepEqual(cards(tracking), ["roadmap", "follow-ups", "trail", "documents"]);
    const roadmap = "context/roadmap";
    assert.deepEqual(partsOf(tracking, roadmap), ["/count", "/unit/a", "/unit/b", "/unit/c"]);
    assert.deepEqual(partsOf(tracking, `${roadmap}/count`), ["/words", "/at"]);
    assert.equal(wordsOf(at(`${roadmap}/count`, tracking)), "#7 · 3 units 2027-01-05T10:00:00Z");
    assert.deepEqual(
      ["a", "b", "c"].map((id) => [
        partsOf(tracking, `${roadmap}/unit/${id}/line`),
        wordsOf(at(`${roadmap}/unit/${id}`, tracking)),
      ]),
      [
        [["/number", "/issue", "/state"], "1. #5 First x ✓ landed"],
        // One not filed yet by its name, here its Row's id; how its run goes, its Pill unmarked.
        [["/number", "/name", "/state", "/run"], "2. b ▶ in progress ⏸ waiting on you at Plan"],
        [["/issue", "/state", "/next"], "lib#7 Third … pending UP NEXT"],
      ],
    );
    assert.equal(at(`${roadmap}/unit/c/line/next`, tracking).kind, "Tag");
    assert.equal(at(`${roadmap}/unit/b/line/run/state`, tracking).marks, undefined);
    // No line of the Context chooses anything.
    assert.equal(
      elementsOf(tracking).some(({ action, subject }) => action?.kind === "select" || subject !== undefined),
      false,
    );
    // The Legends of what the Cards drew, after them.
    assert.deepEqual(keys(tracking), [
      "context/cards",
      "context/legend/states",
      "context/legend/runs",
      "context/legend/marks",
    ]);
    assert.deepEqual(lines(at("context/legend/runs", tracking)), ["⏸ waiting on you, the unit's run waits on you"]);
    assert.deepEqual(lines(at("context/legend/marks", tracking)), [
      "UP NEXT still outer Ring: the next unit, not started",
    ]);
    const none = panelOf({ kind: "tracking", issue: 7, wip: { step: "architecture" } });
    assert.deepEqual(partsOf(none, roadmap), ["/count", "/none"]);
    assert.deepEqual(lines(at(roadmap, none)), [
      "#7 · 0 units",
      "No units yet: they are written from the architecture at its sign-off.",
    ]);
    // A unit with no mirror of its run: what holds it back and what is read of it stand below its line.
    const held = panelOf({
      kind: "tracking",
      spans: "two places",
      rows: [
        { id: "a", unit: { n: 1, issue: 5 } },
        { id: "b", unit: { n: 2, issue: 6, after: [5], reading: { status: "unread" } } },
      ],
    });
    assert.deepEqual(partsOf(held, `${roadmap}/unit/b`), ["/line", "/held/after", "/reading"]);
    assert.equal(wordsOf(at(`${roadmap}/unit/b/held/after`, held)), "comes after #5");
  });

  it("reads an item's state in either case of letters", () => {
    const items = [
      { issue: 2, state: "CLOSED", stateReason: "NOT_PLANNED" },
      { issue: 3, state: "closed", stateReason: "duplicate" },
      { issue: 4, state: "open" },
      { issue: 5, state: "OPEN", stateReason: "completed" },
      { issue: 6, state: "Odd" },
      { issue: 7 },
      { issue: 8, state: "Closed", stateReason: "completed" },
    ];
    const panel = panelOf({ roadmap: { issue: 9, title: "The roadmap", asOf: "2027-01-05T10:00:00Z", items } });
    const roadmap = "context/roadmap";
    // An issue whose data has a roadmap: when it was read, the roadmap's own issue, and a line per item.
    assert.deepEqual(partsOf(panel, roadmap), [
      "/count",
      "/parent",
      "/item/#2",
      "/item/#3",
      "/item/#4",
      "/item/#5",
      "/item/#6",
      "/item/#7",
      "/item/#8",
    ]);
    assert.deepEqual(partsOf(panel, `${roadmap}/count`), ["/at"]);
    assert.equal(wordsOf(at(`${roadmap}/parent`, panel)), "#9 The roadmap");
    assert.deepEqual(lines(at(roadmap, panel)).slice(2), [
      "#2 closed · not planned",
      "#3 closed · duplicate",
      "#4 open",
      "#5 open",
      // Another state stands as it is written; none recorded has no caption.
      "#6 Odd",
      "#7",
      "#8 closed",
    ]);
    const state = at(`${roadmap}/item/#2/state`, panel);
    assert.deepEqual([state.kind, "role" in state ? state.role : ""], ["Text", "caption"]);
    assert.deepEqual(partsOf(panel, `${roadmap}/item/#7`), ["/number"]);
    // With no day it was read, the Card has no first line.
    const undated = panelOf({ roadmap: { issue: 9, items: [{ issue: 2 }] } });
    assert.deepEqual(partsOf(undated, roadmap), ["/parent", "/item/#2"]);
  });

  it("tells this board's item by its number and no other repository", () => {
    const items = [
      { issue: 4, title: "Before" },
      { issue: 1, repo: "o/lib", title: "Another's", ref: "other.md#a", section: "Elsewhere" },
      { issue: 1, title: "Mine", state: "OPEN", ref: "roadmap.md#core", section: "Core" },
    ];
    const roadmap = { issue: 9, title: "The roadmap", asOf: "2027-01-05T10:00:00Z", items };
    // On an issue's board the roadmap's Card marks its own item, and no Card of the item stands.
    const issue = panelOf({ roadmap });
    assert.deepEqual(cards(issue), ["roadmap", "follow-ups", "trail", "documents"]);
    const own = "context/roadmap/item/#1";
    assert.deepEqual(partsOf(issue, own), ["/number", "/title", "/state", "/this", "/section"]);
    assert.equal(wordsOf(at(own, issue)), "#1 Mine open this board roadmap: Core");
    assert.equal(opened(issue, `${own}/section`), `file ${FOLDER}/roadmap.md`);
    // The item of another repository with the same number is no item of this board.
    assert.deepEqual(partsOf(issue, "context/roadmap/item/o/lib#1"), ["/number", "/title"]);
    assert.equal(wordsOf(at("context/roadmap/item/o/lib#1", issue)), "lib#1 Another's");
    // On a tracking issue's board the item has a Card of its own, first: the roadmap's issue, the item's place among
    // the items, when the roadmap was read, and the item.
    const tracking = panelOf({ kind: "tracking", roadmap });
    assert.deepEqual(cards(tracking), ["item", "roadmap", "follow-ups", "trail", "documents"]);
    const card = at("context/item", tracking);
    assert.deepEqual([card.kind, "text" in card ? card.text : ""], ["Card", "Roadmap item"]);
    assert.deepEqual(partsOf(tracking, "context/item"), ["/count", "/parent", "/own"]);
    assert.deepEqual(lines(card), [
      "#9 · 3 of 3 items 2027-01-05T10:00:00Z",
      "#9 The roadmap",
      "#1 Mine open this board roadmap: Core",
    ]);
    // A roadmap of one item says no place among its items; a section with no name is its roadmap section.
    const one = panelOf({ kind: "tracking", roadmap: { issue: 9, items: [{ issue: 1, ref: "roadmap.md#core" }] } });
    assert.deepEqual(lines(at("context/item", one)), ["#9", "#9", "#1 this board its roadmap section"]);
    // An issue the roadmap names twice is one item, the first that names it, on both boards.
    const twice = { issue: 9, items: [{ issue: 4 }, { issue: 4, title: "Again" }, { issue: 1 }, { issue: 1 }] };
    assert.deepEqual(lines(at("context/item", panelOf({ kind: "tracking", roadmap: twice }))), [
      "#9 · 2 of 2 items",
      "#9",
      "#1 this board",
    ]);
    assert.deepEqual(partsOf(panelOf({ roadmap: twice }), "context/roadmap"), ["/parent", "/item/#4", "/item/#1"]);
    // A tracking issue's board whose roadmap names no such item has no Card of it, and neither has one with none.
    const others = { issue: 9, items: [{ issue: 1, repo: "o/lib" }, { issue: 2 }] };
    assert.deepEqual(cards(panelOf({ kind: "tracking", roadmap: others })), [
      "roadmap",
      "follow-ups",
      "trail",
      "documents",
    ]);
    assert.deepEqual(cards(panelOf({ kind: "tracking" })), ["roadmap", "follow-ups", "trail", "documents"]);
  });

  it("names a follow-up by its issue, else its name", () => {
    const followUps = [
      // Both: by its issue, with its title and its note.
      { issue: 7, repo: "o/lib", title: "Seven", note: "See `x`.", name: "F1" },
      { name: "F2 a/b", note: "Later." },
      { name: "F3" },
      { note: "A note alone." },
      // One named twice stands once, at its first place, by its issue and by its name.
      { issue: 7, repo: "o/lib", title: "Again" },
      { name: "F3", note: "Twice." },
      { issue: 8 },
      { note: "Another." },
    ];
    const panel = panelOf({ followUps });
    const key = "context/follow-ups";
    assert.deepEqual(partsOf(panel, key), [
      "/count",
      "/issue/o/lib#7",
      "/name/F2%0020a%002Fb",
      "/name/F3",
      // One with neither by its place in the data's list.
      "/4",
      "/issue/#8",
      "/8",
    ]);
    assert.deepEqual(lines(at(key, panel)), [
      "6",
      "lib#7 Seven — See x .",
      "F2 a/b not filed — Later.",
      "F3 not filed",
      "A note alone.",
      "#8",
      "Another.",
    ]);
    assert.deepEqual(partsOf(panel, `${key}/issue/o/lib#7`), ["/number", "/title", "/dash", "/note"]);
    assert.deepEqual(partsOf(panel, `${key}/name/F2%0020a%002Fb`), ["/name", "/filed", "/dash", "/note"]);
    // A note with nothing before it has no dash.
    assert.deepEqual(partsOf(panel, `${key}/4`), ["/note"]);
    const [name, filed] = [at(`${key}/name/F3/name`, panel), at(`${key}/name/F3/filed`, panel)];
    assert.deepEqual([name.kind, filed.kind, "role" in filed ? filed.role : ""], ["CodeLabel", "Text", "caption"]);
    assert.equal(opened(panel, `${key}/issue/#8/number`), "link https://github.com/o/r/issues/8");
    const count = at(`${key}/count/words`, panel);
    assert.equal("role" in count ? count.role : "", "caption");
    // With none, one sentence after the count.
    assert.deepEqual(lines(at(key, panelOf())), ["0", "None recorded."]);
    assert.deepEqual(partsOf(panelOf(), key), ["/count", "/none"]);
  });

  it("puts the trail in the order of its moments", () => {
    const milestones = [
      { column: "gap", label: "Gap found", date: "2027-01-02", ref: "plan.md#a", note: "A `note`." },
      { column: "odd", label: "No day" },
      { label: "The same moment", date: "2027-01-02T10:00:00+02:00" },
    ];
    const trail = [
      { date: "2027-01-02T09:00:00Z", label: "Later by its instant", column: "verdict" },
      // Written as ten o'clock, in a zone two hours ahead: eight o'clock, before the line above.
      { date: "2027-01-02T10:00:00+02:00", label: "Earlier, in another zone", ref: "abcdef1" },
      { date: "2027-01-01T23:00:00Z", label: "The day before", column: "built" },
      { label: "No day either", column: "considered" },
      { date: "2027-01-02", label: "A day alone" },
    ];
    const panel = panelOf({ milestones, trail });
    const key = "context/trail";
    // An event with no day first; then by day; on a day, a day alone before an instant, and the instants by
    // themselves; at one moment the milestones, then the trail. A key holds an event's place in its own list.
    assert.deepEqual(partsOf(panel, key), [
      "/count",
      "/milestone/2",
      "/line/4",
      "/line/3",
      "/milestone/1",
      "/line/5",
      "/milestone/3",
      "/line/2",
      "/line/1",
    ]);
    assert.deepEqual(lines(at(key, panel)), [
      "8 events",
      // A phase no table knows stands as it is written.
      "odd No day",
      "CONSIDERED No day either",
      "2027-01-01T23:00:00Z BUILT The day before",
      "2027-01-02 GAP Gap found A note . plan.md#a",
      "2027-01-02 A day alone",
      "2027-01-02T08:00:00Z The same moment",
      "2027-01-02T08:00:00Z Earlier, in another zone abcdef1",
      "2027-01-02T09:00:00Z VERDICT Later by its instant",
    ]);
    assert.deepEqual(partsOf(panel, `${key}/milestone/1`), ["/at", "/phase", "/label", "/note", "/ref"]);
    assert.deepEqual(partsOf(panel, `${key}/line/2`), ["/at", "/label", "/ref"]);
    assert.equal(at(`${key}/milestone/1/phase`, panel).kind, "Tag");
    assert.equal(opened(panel, `${key}/milestone/1/ref`), `file ${FOLDER}/plan.md`);
    assert.equal(opened(panel, `${key}/line/2/ref`), "link https://github.com/o/r/commit/abcdef1");
    // A name that every object has is no phase of the table: it stands as it is written.
    const inherited = panelOf({
      milestones: [{ column: "constructor", label: "A milestone" }],
      trail: [
        { column: "toString", label: "A line" },
        { column: "__proto__", label: "Another" },
      ],
    });
    assert.deepEqual(lines(at(key, inherited)), [
      "3 events",
      "constructor A milestone",
      "toString A line",
      "__proto__ Another",
    ]);
    // One event, and none.
    assert.deepEqual(lines(at(key, panelOf({ trail: [{ label: "Alone" }] }))), ["1 event", "Alone"]);
    assert.deepEqual(lines(at(key, panelOf())), ["0 events", "No dated events yet."]);
    assert.deepEqual(partsOf(panelOf(), key), ["/count", "/none"]);
  });

  it("leaves out a line that says a run did not run, and does not count it", () => {
    const trail = [
      { date: "2027-01-02", label: "Plan accepted" },
      { date: "2027-01-03", label: "Run not running for 2 h 5 min" },
      { date: "2027-01-04", label: "Landed" },
      // The words anywhere but at its beginning say something else.
      { date: "2027-01-05", label: "The Run not running for long" },
    ];
    const panel = panelOf({ trail, milestones: [{ date: "2027-01-03", label: "Run not running for a milestone" }] });
    const key = "context/trail";
    // No key moves for the line left out: each line keeps its place in the data's list.
    assert.deepEqual(partsOf(panel, key), ["/count", "/line/1", "/milestone/1", "/line/3", "/line/4"]);
    assert.equal(wordsOf(at(`${key}/count`, panel)), "4 events");
    assert.equal(
      elementsOf(panel).some((element) => "text" in element && element.text === "Run not running for 2 h 5 min"),
      false,
    );
    const only = panelOf({ trail: [{ label: "Run not running for 1 h" }] });
    assert.deepEqual(lines(at(key, only)), ["0 events", "No dated events yet."]);
  });

  it("opens the work board by the key of the board.json beside its page, the state board by its file", () => {
    const [work, state] = ["context/documents/work-board", "context/documents/state-board"];
    /** @param {object} fields  @returns what the two lines of the documents open */
    const both = (fields) => {
      const panel = panelOf(fields);
      return [opened(panel, `${work}/name`), opened(panel, `${state}/name`)];
    };
    // Links that name both, read from the board's own folder.
    const links = {
      workBoard: "../index.html",
      repoBoard: "../../dashboards/index.html",
      repoPage: "../../index.html",
    };
    assert.deepEqual(both({ links }), ["board o/r/docs/plans/board.json", "file docs/dashboards/index.html"]);
    assert.deepEqual(both({ links: { ...links, workBoard: "../live/index.html" } }), [
      "board o/r/docs/plans/live/board.json",
      "file docs/dashboards/index.html",
    ]);
    // The state board by its board, else by its page.
    assert.deepEqual(both({ links: { repoPage: "../../index.html" } }), ["nothing", "file docs/index.html"]);
    // Links that name neither: the words stand, and open nothing.
    assert.deepEqual(both({ links: {} }), ["nothing", "nothing"]);
    // An address that leads out of the repository, and one that is not relative.
    assert.deepEqual(both({ links: { workBoard: "../../../../out/index.html", repoBoard: "/abs/index.html" } }), [
      "nothing",
      "nothing",
    ]);
    // No links at all, a board written before its data named them: the repository's own places, from its root.
    assert.deepEqual(both({}), ["board o/r/docs/plans/board.json", "file docs/dashboards/index.html"]);
    assert.deepEqual(both({ folder: "docs/plans/1-a/2-b" }), [
      "board o/r/docs/plans/board.json",
      "file docs/dashboards/index.html",
    ]);
    // The line of each, its name and what it holds, whether it opens something or not.
    for (const fields of [{}, { links: {} }]) {
      const panel = panelOf(fields);
      assert.deepEqual(partsOf(panel, work), ["/name", "/words"]);
      assert.deepEqual(lines(at(work, panel)), ["Repository work board", "every run in the repository"]);
      assert.deepEqual(lines(at(state, panel)), ["Repository state board", "the repository as built"]);
      const words = at(`${state}/words`, panel);
      assert.equal("role" in words ? words.role : "", "caption");
    }
    // The roadmap's sentence opens the same two, by the same addresses.
    const words = "context/roadmap/words";
    const named = panelOf({ links });
    assert.deepEqual(
      [opened(named, `${words}/work-board`), opened(named, `${words}/state-board`)],
      ["board o/r/docs/plans/board.json", "file docs/dashboards/index.html"],
    );
    const unnamed = panelOf({ links: {} });
    assert.deepEqual(
      [opened(unnamed, `${words}/work-board`), opened(unnamed, `${words}/state-board`)],
      ["nothing", "nothing"],
    );
  });

  it("names a document with no path and one with no label", () => {
    const systems = [
      { slug: "core", name: "Core", slot: 2, board: "docs/systems/core.html" },
      { slug: "tools", slot: 3, page: "docs/tools.html" },
      { slug: "plain", name: "Plain" },
    ];
    const documents = [
      { label: "The plan", path: "plan.md", note: "Read `first`." },
      { path: "research/notes.md" },
      { label: "A talk" },
      { note: "A note alone." },
      { label: "Elsewhere", path: "https://example.com/a" },
    ];
    const panel = panelOf({ systems, documents });
    const key = "context/documents";
    assert.deepEqual(partsOf(panel, key), [
      "/document/1",
      "/document/2",
      "/document/3",
      "/document/4",
      "/document/5",
      "/work-board",
      "/state-board",
      // A system whose name opens something, by its slug; one that opens nothing has no line.
      "/system/core",
      "/system/tools",
    ]);
    assert.deepEqual(lines(at(key, panel)).slice(0, 5), [
      "The plan — Read first .",
      // One with no label by its path; one with no path by its label, which opens nothing.
      "research/notes.md",
      "A talk",
      "A note alone.",
      "Elsewhere",
    ]);
    assert.deepEqual(partsOf(panel, `${key}/document/1`), ["/ref", "/dash", "/note"]);
    assert.deepEqual(partsOf(panel, `${key}/document/4`), ["/note"]);
    assert.deepEqual(
      [1, 2, 3, 5].map((n) => [at(`${key}/document/${n}/ref`, panel).kind, opened(panel, `${key}/document/${n}/ref`)]),
      [
        ["CodeLabel", `file ${FOLDER}/plan.md`],
        ["CodeLabel", `file ${FOLDER}/research/notes.md`],
        ["Text", "nothing"],
        ["Text", "link https://example.com/a"],
      ],
    );
    // A system's line: its name in its colour, which opens its board, else its page; and the Legend of the colours.
    assert.deepEqual(lines(at(`${key}/system/core`, panel)), ["Core", "its system board"]);
    assert.deepEqual(lines(at(`${key}/system/tools`, panel)), ["tools", "its system board"]);
    const name = at(`${key}/system/core/name`, panel);
    assert.deepEqual([name.kind, name.tone], ["Label", "system-2"]);
    assert.deepEqual(
      [opened(panel, `${key}/system/core/name`), opened(panel, `${key}/system/tools/name`)],
      ["file docs/systems/core.html", "file docs/tools.html"],
    );
    assert.deepEqual(keys(panel), ["context/cards", "context/legend/systems"]);
    assert.deepEqual(keys(at("context/legend/systems", panel)), [
      "context/legend/systems/system-2",
      "context/legend/systems/system-3",
    ]);
    // With no document the two boards stand alone.
    assert.deepEqual(partsOf(panelOf(), key), ["/work-board", "/state-board"]);
  });

  it("orders the notes by their names, and draws a text, a list and moments", () => {
    // Three notes, in another order than their names': a text, a list, and one whose name holds a '/'.
    const notes = {
      "b note": "one `x`",
      a: ["first", { what: "second", when: "2027-01-02T10:00:00Z" }],
      "A/b": [{ what: "y", when: "soon" }],
    };
    const panel = panelOf({ notes });
    assert.deepEqual(cards(panel), ["roadmap", "follow-ups", "trail", "documents", "notes"]);
    const key = "context/notes";
    const card = at(key, panel);
    assert.deepEqual([card.kind, "text" in card ? card.text : ""], ["Card", "Notes"]);
    // By the code units of the names, a capital before a small letter.
    assert.deepEqual(partsOf(panel, key), ["/note/A%002Fb", "/note/a", "/note/b%0020note"]);
    assert.deepEqual(
      keys(card).map((note) => lines(at(note, panel))),
      [
        ["A/b.", "y soon"],
        ["a.", "first", "second 2027-01-02T10:00:00Z"],
        ["b note.", "one x"],
      ],
    );
    // A note is headed by its name; an entry is a line of its words and its moment.
    assert.deepEqual(partsOf(panel, `${key}/note/a`), ["/label", "/1", "/2"]);
    assert.deepEqual(partsOf(panel, `${key}/note/a/2`), ["/text", "/when"]);
    assert.deepEqual(partsOf(panel, `${key}/note/a/1`), ["/text"]);
    assert.equal(at(`${key}/note/a/label`, panel).kind, "Label");
    const when = at(`${key}/note/a/2/when`, panel);
    assert.deepEqual(
      [when.kind, "time" in when ? when.time : "", "role" in when ? when.role : ""],
      ["Text", "2027-01-02T10:00:00Z", "caption"],
    );
    // A moment that is no stamp stands as it is written.
    assert.equal(wordsOf(at(`${key}/note/A%002Fb/1/when`, panel)), "soon");
    // The Card stands only where the data has a note.
    assert.equal(cards(panelOf()).includes("notes"), false);
    assert.equal(cards(panelOf({ notes: {} })).includes("notes"), false);
  });
});
