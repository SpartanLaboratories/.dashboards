// Holds src/boards/runs/inspector.js: which entries it has and in which order, and what each says.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatDay } from "../../../../src/boards/calendar.js";
import { flowModel } from "../../../../src/boards/flow.js";
import { inspectorOf } from "../../../../src/boards/runs/inspector.js";
import { flowItems } from "../../../../src/boards/runs/items.js";
import { issueNodes } from "../../../../src/boards/runs/waits.js";
import { waitsGraph } from "../../../../src/boards/waits.js";
import { FLOW } from "../../../../src/boards/work-board/runs.js";
import { at, elementsOf, keys, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @param {object} fields */
function entriesOf(fields) {
  const { model, forest, place } = boardOf(fields);
  const flow = flowModel(flowItems(model.rows), model.generated?.day ?? model.asOf?.day);
  return inspectorOf([{ model, forest, place, flow, setting: FLOW }], waitsGraph(issueNodes([model], place)), place);
}

/**
 * The entries of two repositories, o/a and o/b, on one board.
 * @param {object} first  the fields of o/a's data
 * @param {object} second  the fields of o/b's data
 */
function entriesOfTwo(first, second) {
  const everywhere = { prefix: "", repo: "", boardOf: () => undefined };
  const boards = [
    { repo: "o/a", ...first },
    { repo: "o/b", ...second },
  ].map((fields) => {
    const board = boardOf(fields);
    const { repo, rows } = board.model;
    const setting = {
      ...FLOW,
      about: `about/${repo}`,
      dayKey: (/** @type {number} */ day) => `day:${repo}:${formatDay(day)}`,
      kicker: `issues of ${repo} · one day`,
    };
    return { ...board, flow: flowModel(flowItems(rows)), setting };
  });
  const nodes = issueNodes(boards.map(({ model }) => model), everywhere);
  return inspectorOf(boards, waitsGraph(nodes), everywhere);
}

/**
 * The words of an entry of two repositories, a line each.
 * @param {ReturnType<typeof entriesOfTwo>} entries
 * @param {string} subject
 */
const linesAbout = (entries, subject) =>
  (entries.find((one) => one.subject === subject)?.children ?? []).map(wordsOf);

/**
 * The entry of a subject.
 * @param {object} fields
 * @param {string} [subject]
 */
function entryOf(fields, subject = "o/r#1") {
  const entry = entriesOf(fields).find((one) => one.subject === subject);
  assert.ok(entry?.children !== undefined);
  return { text: entry.text, children: entry.children, words: entry.children.map(wordsOf) };
}

/** @param {object} fields @param {object} [board] */
const rowEntry = (fields, board) => entryOf({ rows: [{ issue: 1, status: "building", ...fields }], ...board });

const VISITS = [
  {
    step: "plan",
    label: "Plan",
    family: "planning",
    shade: 0,
    from: "2027-01-02T10:00:00Z",
    to: "2027-01-02T11:00:00Z",
  },
  { step: "implementation", family: "build", from: "2027-01-02T11:00:00Z", to: "2027-01-02T14:00:00Z" },
];

describe("src/boards/runs/inspector.js", () => {
  it("has an entry for each issue, the Rows, the tree's, a wait's and the Context's, and then one for each day", () => {
    const entries = entriesOf({
      rows: [
        {
          issue: 5,
          parent: 2,
          created: "2027-01-02",
          waitsOn: [
            { issue: 8, state: "OPEN" },
            { issue: 2, state: "OPEN" },
          ],
        },
        {
          issue: 1,
          title: "One",
          created: "2027-01-01",
          waitsOn: [{ issue: 5 }, { issue: 7, repo: "o/lib", state: "OPEN" }],
        },
      ],
      roadmap: [
        { issue: 2, title: "Two", items: [{ issue: 5 }, { issue: 3, title: "Three" }] },
        {
          issue: 4,
          spans: "x",
          items: [{ issue: 1 }, { issue: 9, title: "Nine" }, { issue: 7, repo: "o/lib", title: "Seven" }],
        },
      ],
      unscheduled: [{ issue: 6, title: "Six" }, { issue: 3 }],
    });
    assert.deepEqual(
      entries.map(({ subject, text }) => `${subject}: ${text}`),
      [
        "o/r#5: #5",
        "o/r#1: #1 One",
        "o/r#2: #2 Two",
        "o/r#3: #3 Three",
        "o/r#4: #4",
        "o/r#8: #8",
        "o/lib#7: lib#7 Seven",
        "o/r#9: #9 Nine",
        "o/r#6: #6 Six",
        "day:2027-01-01: 1 Jan 2027",
        "day:2027-01-02: 2 Jan 2027",
      ],
    );
  });

  it("says what an issue is, its state, its system and what it is part of", () => {
    const { text, children } = rowEntry({ title: "The `one`", systemName: "Vault", system: "a", parent: 9 }, {
      systems: [{ slug: "a", slot: 1 }],
    });
    assert.equal(text, "#1 The one");
    assert.deepEqual(children.map(({ key }) => key), ["about/#1/title", "about/#1/state"]);
    assert.deepEqual(children.map(wordsOf), ["#1 The one", "● building Vault part of #9"]);
    assert.equal(at("about/#1/state/system", ...children).tone, "system-1");
    assert.equal(at("about/#1/state/pill", ...children).marks, undefined);
    assert.equal(rowEntry({ chain: {} }).words[1], "● building no system recorded");
    const landed = { status: "landed", landed: { into: "feat/x", date: "2027-01-02" } };
    assert.equal(rowEntry(landed).words[1], "✓ landed into feat/x no system recorded");
    const listed = { roadmap: [{ issue: 8, items: [{ issue: 1 }] }] };
    assert.equal(rowEntry({ folder: "7-x/1-y" }, listed).words[1], "● building no system recorded part of #8");
  });

  it("says when a run landed", () => {
    /** @param {object} fields */
    const landing = (fields) => rowEntry(fields).words[2];
    assert.equal(
      landing({ status: "landed", run: { rows: 1 }, landed: { date: "2027-01-02" } }),
      "landed 2027-01-02 1 Row",
    );
    assert.equal(
      landing({ status: "landed", run: { rows: 14, merged: "2027-01-02T03:00:00Z" } }),
      "landed 2027-01-02T03:00:00Z 14 Rows",
    );
    assert.equal(landing({ status: "landed", run: {} }), "its landing day not recorded");
    assert.equal(landing({ status: "building", run: {} }), "no step times recorded");
  });

  it("says how long a run took, by kind of work and visit by visit", () => {
    const { children, words } = rowEntry({ run: { visits: VISITS, untimed: 1 } });
    assert.deepEqual(words.slice(2), [
      "4 h active so far over 2 timed visits (1 visit without times, not counted).",
      "",
      "planning 1 h (25 %), building 3 h (75 %)",
      "Plan From 2027-01-02T10:00:00Z To 2027-01-02T11:00:00Z Time 1 h",
      "implementation From 2027-01-02T11:00:00Z To 2027-01-02T14:00:00Z Time 3 h",
    ]);
    const timeline = at("about/#1/timeline", ...children);
    assert.deepEqual("parts" in timeline && timeline.parts.map(({ key, value }) => `${key}: ${value}`), [
      "about/#1/timeline/plan/2027-01-02T10:00:00Z: 3600",
      "about/#1/timeline/implementation/2027-01-02T11:00:00Z: 10800",
    ]);
    assert.equal(at("about/#1/visits/plan/2027-01-02T10:00:00Z", ...children).tone, "work-planning-a");
    const instant = [{ step: "plan", family: "planning", from: "2027-01-02T10:00:00Z", to: "2027-01-02T10:00:00Z" }];
    const short = rowEntry({ status: "landed", landed: { date: "2027-01-02" }, run: { visits: instant } });
    assert.deepEqual(short.words.slice(3, 6), ["under 1 min active over 1 timed visit.", "", "planning under 1 min"]);
  });

  it("says where no times are recorded", () => {
    assert.equal(rowEntry({ run: {} }).words.at(-1), "no step times recorded");
    const landed = { status: "landed", landed: { date: "2027-01-02" } };
    assert.deepEqual(rowEntry(landed).words.slice(2), [
      "landed 2027-01-02",
      "No step times recorded on its board; it landed 2 Jan.",
    ]);
    assert.deepEqual(rowEntry({ ...landed, chain: {} }).words.slice(2), ["landed 2027-01-02"]);
  });

  it("says nothing of a landing for an issue under way, though its Row holds a day of one", () => {
    const landed = { date: "2027-01-02" };
    const sentence = "No step times recorded on its board; it landed 2 Jan.";
    assert.ok(rowEntry({ status: "merged", landed }).words.includes(sentence));
    for (const status of ["building", "halted", "next"]) {
      const { children, words } = rowEntry({ status, landed });
      assert.ok(!children.some(({ key }) => key === "about/#1/no-times"), status);
      assert.deepEqual(words.filter((line) => line.includes("it landed")), [], status);
    }
  });

  it("says what was built and what each review found", () => {
    const qa = [
      { pass: 1, verdict: "changes-requested", findings: { code: 1 } },
      { pass: 2, verdict: "changes-requested" },
      { pass: 3, verdict: "running", findings: { code: 1 } },
    ];
    const { children } = rowEntry({ run: { asBuilt: { amended: 6, "as-planned": 5 }, qa } });
    assert.deepEqual(children.slice(3).map(({ kind, key }) => `${kind} ${key}`), [
      "ShareBar about/#1/as-built",
      "Text about/#1/as-built/counts",
      "SlotBar about/#1/reviews",
      "Text about/#1/reviews/1",
      "Text about/#1/reviews/2",
      "Text about/#1/reviews/3",
    ]);
    assert.deepEqual(children.slice(4).map(wordsOf), [
      "5 as planned · 6 amended",
      "",
      "Quality Review 1: changes requested · 1 finding (1 code)",
      "Quality Review 2: changes requested · findings not recorded",
      "Quality Review 3: in progress",
    ]);
    const slots = at("about/#1/reviews", ...children);
    assert.equal("max" in slots && slots.max, 3);
  });

  it("says what waits on an issue, and what it waits on", () => {
    const board = {
      rows: [
        { issue: 1, title: "One", status: "building" },
        {
          issue: 2,
          status: "building",
          waitsOn: [{ issue: 1 }, { issue: 7, repo: "o/lib", state: "CLOSED" }, { issue: 6, state: "OPEN" }],
        },
        { issue: 3, status: "building", waitsOn: [{ issue: 2 }] },
        { issue: 4, status: "building" },
      ],
      roadmap: [{ issue: 6, title: "Six" }],
    };
    assert.deepEqual(entryOf(board).words.slice(2), [
      "Waiting on it: 2 issues, directly or through others; the longest chain 2 waits",
    ]);
    assert.deepEqual(entryOf(board, "o/r#2").words.slice(2), [
      "Waiting on it: 1 issue, directly or through others; the longest chain 1 wait",
      "It waits on #1 One building lib#7 no board here · closed #6 Six no board here · open",
    ]);
    assert.deepEqual(entryOf(board, "o/r#3").words[2], "Waiting on it: nothing on this board");
    assert.equal(entryOf(board, "o/r#4").words.length, 2);
  });

  it("says what is known of an issue with no Row", () => {
    const board = {
      systems: [{ slug: "a", name: "Vault", slot: 2 }],
      rows: [{ issue: 1, status: "building", waitsOn: [{ issue: 9, state: "OPEN" }] }],
      roadmap: [
        { issue: 2, items: [{ issue: 3, title: "Three", state: "OPEN" }, { issue: 4 }] },
        { issue: 1, spans: "x", items: [{ issue: 5, repo: "o/lib", title: "Five", state: "CLOSED" }] },
      ],
      unscheduled: [{ issue: 6, system: "a" }],
    };
    assert.deepEqual(entryOf(board, "o/r#3").words, ["#3 Three", "… not started part of #2"]);
    assert.deepEqual(entryOf(board, "o/r#4").words, ["#4", "part of #2"]);
    assert.deepEqual(entryOf(board, "o/r#2").words, ["#2"]);
    assert.deepEqual(entryOf(board, "o/lib#5").words, ["lib#5 Five", "no board here · closed"]);
    assert.deepEqual(entryOf(board, "o/r#6").words, ["#6", "no board here · open Vault"]);
    assert.deepEqual(entryOf(board, "o/r#9").words.slice(1), [
      "no board here · open",
      "Waiting on it: 1 issue, directly or through others; the longest chain 1 wait",
    ]);
  });

  it("names an issue only a wait puts before the Context by the title the Context has", () => {
    const board = {
      rows: [
        {
          issue: 1,
          status: "building",
          waitsOn: [
            { issue: 7, state: "OPEN" },
            { issue: 8, repo: "o/lib", state: "OPEN" },
            { issue: 9, state: "OPEN" },
          ],
        },
        { issue: 2, status: "building" },
      ],
      roadmap: [{ issue: 2, spans: "x", items: [{ issue: 8, repo: "o/lib", title: "Eight" }, { issue: 9 }] }],
      unscheduled: [
        { issue: 7, title: "Seven" },
        { issue: 8, title: "The board's own" },
        { issue: 9, title: "Nine" },
      ],
    };
    const seven = entryOf(board, "o/r#7");
    assert.deepEqual([seven.text, seven.words[0]], ["#7 Seven", "#7 Seven"]);
    assert.equal(entryOf(board, "o/lib#8").text, "lib#8 Eight");
    assert.equal(entryOf(board, "o/r#9").text, "#9 Nine");
    assert.equal(
      entryOf(board).words.at(-1),
      "It waits on #7 Seven no board here · open lib#8 Eight no board here · open #9 Nine no board here · open",
    );
  });

  it("names an issue by its title, though the first list that names it gives none", () => {
    const away = { issue: 7, repo: "o/x" };
    /** @param {object} fields @param {string} subject */
    const named = (fields, subject) => {
      const { text, words } = entryOf(fields, subject);
      return [text, words[0]];
    };
    const unscheduled = [{ issue: 7, title: "Seven" }];
    assert.deepEqual(
      named({ roadmap: [{ issue: 1, spans: "x", items: [{ issue: 7 }] }], unscheduled }, "o/r#7"),
      ["#7 Seven", "#7 Seven"],
      "an entry that spans others, then an open issue on no roadmap",
    );
    const titled = { issue: 2, spans: "x", items: [{ ...away, title: "Away" }] };
    assert.deepEqual(
      named({ roadmap: [{ issue: 1, spans: "x", items: [away] }, titled] }, "o/x#7"),
      ["x#7 Away", "x#7 Away"],
      "two entries that span others",
    );
    assert.deepEqual(
      named({ roadmap: [{ issue: 1, items: [away] }, titled] }, "o/x#7"),
      ["x#7 Away", "x#7 Away"],
      "an issue of the tree, then an entry that spans others",
    );
  });

  for (const [source, fields] of /** @type {const} */ ([
    ["its group", { groups: [{ key: "a", issue: 7, title: "Seven" }] }],
    ["its roadmap entry", { roadmap: [{ issue: 7, title: "Seven" }] }],
    ["an entry that lists it", { roadmap: [{ issue: 9, items: [{ issue: 7, title: "Seven" }] }] }],
    ["an entry that spans others", { roadmap: [{ issue: 9, spans: "x", items: [{ issue: 7, title: "Seven" }] }] }],
    ["the open issues on no roadmap", { unscheduled: [{ issue: 7, title: "Seven" }] }],
  ])) {
    it(`names an issue by the title ${source} gives it, where its Row has none, and by its Row's where it has`, () => {
      const waiting = { issue: 1, status: "building", waitsOn: [{ issue: 7, state: "OPEN" }] };
      /** @param {readonly object[]} rows */
      const named = (rows) => {
        const { text, words } = entryOf({ ...fields, rows: [waiting, ...rows] }, "o/r#7");
        const line = entryOf({ ...fields, rows: [waiting, ...rows] }).words.at(-1) ?? "";
        return [text, words[0], line.startsWith("It waits on #7 Seven ")];
      };
      assert.deepEqual(named([]), ["#7 Seven", "#7 Seven", true], "no Row");
      assert.deepEqual(named([{ issue: 7 }]), ["#7 Seven", "#7 Seven", true], "a Row with no title");
      assert.deepEqual(named([{ issue: 7, title: "Its own" }]), ["#7 Its own", "#7 Its own", false], "its own title");
    });
  }

  it("says what an issue of another repository is part of", () => {
    const board = {
      rows: [{ issue: 5, parent: 3 }],
      roadmap: [
        { issue: 11, spans: "x", items: [{ issue: 5, repo: "o/lib" }, { issue: 6, repo: "o/lib" }] },
        { issue: 10, items: [{ issue: 5, repo: "o/lib", title: "Away", state: "OPEN" }] },
      ],
    };
    assert.deepEqual(entryOf(board, "o/lib#5").words, ["lib#5 Away", "… not started part of #10"]);
    assert.deepEqual(entryOf(board, "o/lib#6").words, ["lib#6", "no board here · open"]);
    assert.ok(entryOf(board, "o/r#5").words[1]?.endsWith("part of #3"));
  });

  it("says what was filed and landed on a day", () => {
    const board = {
      rows: [
        { issue: 1, title: "One", status: "landed", created: "2027-01-01", landed: { date: "2027-01-02" } },
        { issue: 2, created: "2027-01-02" },
        { issue: 3, created: "2027-01-01" },
      ],
    };
    const day = entryOf(board, "day:2027-01-02");
    assert.deepEqual(day.words, [
      "issues on this board · one day",
      "1 filed · 1 landed; open on this board at the day's end: 2 of 3 filed by then.",
      "Filed that day",
      "#2",
      "Landed that day",
      "#1 One",
    ]);
    assert.deepEqual(day.children.map(({ key }) => key), [
      "about/2027-01-02/kicker",
      "about/2027-01-02/counts",
      "about/2027-01-02/filed",
      "about/2027-01-02/filed/#2",
      "about/2027-01-02/landed",
      "about/2027-01-02/landed/#1",
    ]);
    assert.deepEqual(entryOf(board, "day:2027-01-01").words.slice(1), [
      "2 filed; open on this board at the day's end: 2 of 2 filed by then.",
      "Filed that day",
      "#1 One",
      "#3",
    ]);
  });

  it("lists no filing on a day that only a landing stands on", () => {
    const row = { issue: 1, title: "One", status: "landed", created: "2027-01-01", landed: { date: "2027-01-02" } };
    const { words, children } = entryOf({ rows: [row] }, "day:2027-01-02");
    assert.deepEqual(words, [
      "issues on this board · one day",
      "1 landed; open on this board at the day's end: 0 of 1 filed by then.",
      "Landed that day",
      "#1 One",
    ]);
    assert.deepEqual(children.map(({ key }) => key), [
      "about/2027-01-02/kicker",
      "about/2027-01-02/counts",
      "about/2027-01-02/landed",
      "about/2027-01-02/landed/#1",
    ]);
  });

  it("holds no empty Group", () => {
    const entries = entriesOf({
      rows: [{ issue: 1 }, { issue: 2, run: {}, waitsOn: [{ issue: 3 }, { issue: 2 }] }],
      roadmap: [{ issue: 4, items: [{ issue: 5, repo: "o/lib" }] }],
    });
    const groups = entries
      .flatMap(({ children = [] }) => children.flatMap(elementsOf))
      .filter(({ kind }) => kind === "Group");
    assert.ok(groups.length > 0 && groups.every((group) => keys(group).length > 0));
  });

  it("has one entry for an issue two boards name", () => {
    const entries = entriesOfTwo(
      { rows: [{ issue: 1, title: "Its own", status: "building" }] },
      { roadmap: [{ issue: 9, items: [{ issue: 1, repo: "o/a", title: "Another's", state: "OPEN" }] }] },
    );
    const [entry, ...more] = entries.filter(({ subject }) => subject === "o/a#1");
    assert.deepEqual([entry?.text, entry?.children?.[0]?.key, more], ["a#1 Its own", "about/o/a#1/title", []]);
    assert.equal(linesAbout(entries, "o/a#1")[1], "● building no system recorded part of b#9");
  });

  it("takes a system from the issue's own registry", () => {
    /** @param {string} name @param {number} slot */
    const board = (name, slot) => ({
      systems: [{ slug: "s", name, slot }],
      rows: [{ issue: 1, system: "s", systemName: name }],
      unscheduled: [{ issue: 2, system: "s" }],
    });
    const children = entriesOfTwo(board("A", 1), board("B", 2)).flatMap((entry) => entry.children ?? []);
    const labels = ["o/a#1", "o/b#1", "o/a#2", "o/b#2"].map((identity) =>
      at(`about/${identity}/state/system`, ...children),
    );
    assert.deepEqual(labels.map((label) => [wordsOf(label), label.tone]), [
      ["A", "system-1"],
      ["B", "system-2"],
      ["A", "system-1"],
      ["B", "system-2"],
    ]);
  });

  it("takes a parent from its own board, else from another's roadmap", () => {
    const entries = entriesOfTwo(
      { rows: [{ issue: 1 }, { issue: 2, parent: 1 }, { issue: 3 }] },
      {
        roadmap: [
          {
            issue: 9,
            items: [
              { issue: 2, repo: "o/a" },
              { issue: 3, repo: "o/a" },
            ],
          },
        ],
      },
    );
    assert.ok(linesAbout(entries, "o/a#2")[1]?.endsWith("part of a#1"));
    assert.ok(linesAbout(entries, "o/a#3")[1]?.endsWith("part of b#9"));
    assert.ok(!linesAbout(entries, "o/a#1")[1]?.includes("part of"));
  });

  it("takes a dependency's state from another board's Row", () => {
    const entries = entriesOfTwo(
      { rows: [{ issue: 2, title: "Two", status: "landed" }] },
      { rows: [{ issue: 1, waitsOn: [{ issue: 2, repo: "o/a", state: "OPEN" }] }] },
    );
    assert.equal(linesAbout(entries, "o/b#1").at(-1), "It waits on a#2 Two landed");
  });

  it("files each board's days under its own keys", () => {
    const board = { rows: [{ issue: 1, created: "2027-01-02" }] };
    const days = entriesOfTwo(board, board).filter(({ subject }) => subject.startsWith("day:"));
    assert.deepEqual(days.map(({ subject }) => subject), ["day:o/a:2027-01-02", "day:o/b:2027-01-02"]);
    for (const [index, repo] of ["o/a", "o/b"].entries()) {
      const children = days[index]?.children ?? [];
      assert.ok(children.every(({ key }) => key.startsWith(`about/${repo}/2027-01-02/`)));
      assert.equal(children[0] && wordsOf(children[0]), `issues of ${repo} · one day`);
    }
  });
});
