// Holds src/boards/org-work-board/weeks.js: the week each landing stands in, the Row of each repository, what is left
// out of the weeks, their Legend and the inspector's entry of a week.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { weekEntries, weeksModel, weeksOf } from "../../../../src/boards/org-work-board/weeks.js";
import { at, elementsOf, keys, lines, wordsOf } from "../runs/models.js";
import { boardData, boardsFrom, repositoryData } from "./models.js";

/**
 * The entry of a repository with the Rows of its data.
 * @param {string} name
 * @param {readonly object[]} rows
 * @param {string} [owner]  the organization when left out
 */
const landedIn = (name, rows, owner = "o") =>
  repositoryData(name, { board: boardData(`${owner}/${name}`, { rows }) }, owner);

/**
 * A Row that landed.
 * @param {number} issue
 * @param {string} [date]  no date when left out
 * @param {object} [fields]  its other fields, none when left out
 */
const landing = (issue, date, fields = {}) => ({
  issue,
  status: "landed",
  ...(date === undefined ? {} : { landed: { date } }),
  ...fields,
});

/** @param {object} fields */
function made(fields) {
  const { model, place } = boardsFrom(fields);
  const weeks = weeksModel(model);
  return {
    weeks,
    group: weeksOf(weeks, model.organization, place),
    entries: weekEntries(weeks, model.organization, place),
  };
}

/** @param {readonly object[]} rows  those of the repository o/a */
const ofA = (rows) => made({ repositories: [landedIn("a", rows)] });

const ROW = "weeks/repository/o/a";
const NO_LANDING = "No run has landed in any repository on this board yet.";

describe("src/boards/org-work-board/weeks.js", () => {
  it("takes a landing's day", () => {
    const { rows } = ofA([
      landing(1, "2026-12-28"),
      landing(2, "2027-01-03T23:30:00-02:00"),
      landing(3),
      landing(4, "one day"),
    ]).weeks;
    assert.deepEqual(
      [...(rows[0]?.weeks ?? [])].map(([week, landings]) => [week, landings.map(({ row }) => row.issue)]),
      [
        ["2026-W53", [1]],
        ["2027-W01", [2]],
      ],
    );
    assert.equal(rows[0]?.placed, 2);
    assert.deepEqual(
      rows[0]?.undated.map(({ issue }) => issue),
      [3, 4],
    );
  });

  it("counts landed runs alone", () => {
    const { rows, most } = ofA([
      landing(1, "2026-12-28"),
      landing(2, "2026-12-28", { closed: true }),
      { issue: 3, status: "merged", landed: { date: "2026-12-28" } },
      landing(4, undefined, { closed: true }),
    ]).weeks;
    assert.deepEqual([rows[0]?.placed, rows[0]?.undated.length, most], [1, 0, 1]);
  });

  it("draws every week between the first and the last", () => {
    const { group } = ofA([landing(1, "2027-01-05"), landing(2, "2026-12-22")]);
    assert.deepEqual(keys(at(ROW, group)), [
      `${ROW}/2026-W52`,
      `${ROW}/2026-W53`,
      `${ROW}/2027-W01`,
      `${ROW}/total`,
    ]);
    assert.deepEqual(lines(at(ROW, group)), [
      "W52 · 21 Dec 2026 1",
      "W53 · 28 Dec 2026 ·",
      "W1 · 4 Jan 2027 1",
      "Total 2",
    ]);
    const empty = at(`${ROW}/2026-W53`, group);
    assert.deepEqual(keys(empty), [`${ROW}/2026-W53/none`]);
    assert.ok(!("action" in empty) && !("subject" in empty));
  });

  it("writes a Cell", () => {
    assert.deepEqual(at(`${ROW}/2026-W44`, ofA([landing(1, "2026-10-27")]).group), {
      kind: "Cell",
      key: `${ROW}/2026-W44`,
      subject: "week:o/a:2026-W44",
      action: { kind: "select", keys: ["week:o/a:2026-W44", "o/a#1"] },
      text: "W44 · 26 Oct 2026",
      children: [{ kind: "Text", key: `${ROW}/2026-W44/count`, text: "1" }],
    });
  });

  it("selects a week's runs by day, then number", () => {
    const { group, weeks } = ofA([
      landing(5, "2026-10-27T20:00:00Z"),
      landing(3, "2026-10-27T21:00:00Z"),
      landing(9, "2026-10-26"),
    ]);
    assert.deepEqual(at(`${ROW}/2026-W44`, group).action, {
      kind: "select",
      keys: ["week:o/a:2026-W44", "o/a#9", "o/a#3", "o/a#5"],
    });
    assert.equal(weeks.most, 3);
  });

  it("totals a Row", () => {
    const { group } = ofA([landing(1, "2026-10-27"), landing(2, "2026-10-27"), landing(3)]);
    assert.equal(wordsOf(at(`${ROW}/total`, group)), "Total 2 +1 no date");
    assert.equal(wordsOf(at(`${ROW}/total/count`, group)), "2");
    assert.equal(wordsOf(at(`${ROW}/total/undated`, group)), "+1 no date");
    assert.deepEqual(at(ROW, group).action, { kind: "openLink", href: "https://github.com/o/a" });
  });

  it("draws 520 weeks and leaves the empty ones of 521 out", () => {
    const ten = ofA([landing(1, "2020-01-06"), landing(2, "2029-12-17")]);
    assert.deepEqual([ten.weeks.columns.length, ten.weeks.skipped], [520, 0]);
    assert.ok(!keys(ten.group).includes("weeks/left-out"));
    const more = ofA([landing(1, "2020-01-06"), landing(2, "2029-12-24")]);
    assert.deepEqual(
      more.weeks.columns.map(({ written }) => written),
      ["2020-W02", "2029-W52"],
    );
    assert.equal(
      wordsOf(at("weeks/left-out", more.group)),
      "519 weeks with no landing are left out between the first and the last",
    );
  });

  it("says that one week is left out", () => {
    // The Mondays of 521 weeks, the second left out: 86,400,000 milliseconds are a day.
    const mondays = Array.from({ length: 521 }, (_, index) =>
      new Date(Date.UTC(2020, 0, 6) + index * 7 * 86_400_000).toISOString().slice(0, 10),
    ).filter((_, index) => index !== 1);
    const { weeks, group } = ofA(mondays.map((date, index) => landing(index + 1, date)));
    assert.deepEqual([weeks.columns.length, weeks.skipped], [520, 1]);
    assert.equal(
      wordsOf(at("weeks/left-out", group)),
      "1 week with no landing is left out between the first and the last",
    );
  });

  it("says where nothing has landed", () => {
    const { group, entries } = made({ repositories: [landedIn("a", [{ issue: 1 }]), repositoryData("b")] });
    assert.deepEqual(keys(group), ["weeks/none", "weeks/without"]);
    assert.deepEqual(lines(group), [NO_LANDING, "Not counted, as they have no work-board data: b"]);
    assert.deepEqual(entries, []);
  });

  it("draws Rows with their totals where no landing is dated", () => {
    const { group } = ofA([landing(1)]);
    assert.deepEqual(keys(group), ["weeks/lede", ROW, "weeks/undated", "weeks/legend"]);
    assert.equal(
      wordsOf(at("weeks/lede", group)),
      "Runs landed in each repository by ISO week, Monday to Sunday; a Cell marks its runs wherever this board draws " +
        "them.",
    );
    assert.deepEqual(lines(at(ROW, group)), ["Total 0 +1 no date"]);
    assert.deepEqual(lines(at("weeks/undated", group)), [
      "1 landing with no recorded date, counted and placed in no week:",
      "a#1",
    ]);
    assert.equal(at("weeks/undated/o/a#1", group).kind, "Chip");
    assert.deepEqual(keys(at("weeks/legend", group)), ["weeks/legend/week", "weeks/legend/total"]);
  });

  it("names the repositories not counted", () => {
    const { group } = made({
      repositories: [landedIn("a", [landing(1, "2026-10-27")]), repositoryData("b")],
      organizations: [{ owner: "p", repositories: [repositoryData("c", {}, "p")] }],
    });
    assert.deepEqual(lines(at("weeks/without", group)), ["Not counted, as they have no work-board data:", "b", "p/c"]);
    assert.deepEqual(at("weeks/without/repository/p/c", group).action, {
      kind: "openLink",
      href: "https://github.com/p/c",
    });
    assert.deepEqual(lines(made({ repositories: [repositoryData("b")] }).group), [NO_LANDING]);
  });

  it("shows each Legend entry where it stands", () => {
    /** @param {readonly object[]} rows */
    const legend = (rows) => at("weeks/legend", ofA(rows).group);
    /** @param {readonly string[]} names */
    const named = (...names) => names.map((name) => `weeks/legend/${name}`);
    const full = [landing(1, "2026-10-27")];
    assert.deepEqual(keys(legend(full)), named("count", "week", "select", "total"));
    assert.deepEqual(lines(legend(full)), [
      "runs landed in the week, the count in every Cell; the most in one Cell, 1 run",
      "a week is an ISO week, Monday to Sunday, of the date each landing records (a time by its UTC date): its " +
        "number names its Cell, with its Monday beside it",
      "select a Cell to mark its runs wherever this board draws them and to list them in the inspector",
      "total: the runs placed in the Row's Cells",
    ]);
    const gap = legend([...full, landing(2, "2026-10-27"), landing(3, "2026-11-10"), landing(4)]);
    assert.deepEqual(keys(gap), named("count", "none", "week", "select", "total"));
    const words = lines(gap);
    assert.equal(words[0], "runs landed in the week, the count in every Cell; the most in one Cell, 2 runs");
    assert.equal(words[1], "· no run landed that week");
    assert.equal(
      words[4],
      'total: the runs placed in the Row\'s Cells; "+n no date": runs landed with no recorded date, in no week',
    );
  });

  it("lists a week in the inspector", () => {
    const { entries } = made({
      repositories: [
        landedIn("a", [
          landing(1, undefined, { title: "One", landed: { date: "2026-12-29", pr: 4, version: "1.2.0" } }),
          landing(2, "2026-12-28"),
        ]),
      ],
      organizations: [{ owner: "p", repositories: [landedIn("c", [landing(3, "2026-10-27")], "p")] }],
    });
    const [entry, other] = entries;
    assert.ok(entry !== undefined && other !== undefined && entries.length === 2);
    assert.deepEqual([entry.subject, entry.text], ["week:o/a:2026-W53", "a · week 53 of 2026"]);
    const about = "about/o/a/2026-W53";
    assert.deepEqual(
      entry.children?.map(({ key }) => key),
      [`${about}/span`, `${about}/o/a#2`, `${about}/o/a#1`, `${about}/marked`],
    );
    assert.deepEqual(entry.children?.map(wordsOf), [
      "28 Dec 2026 to 3 Jan 2027 · 2 runs landed",
      "a#2 landed 28 Dec 2026",
      "a#1 One landed 29 Dec 2026 PR #4 1.2.0",
      "Marked wherever this board draws them.",
    ]);
    const line = `${about}/o/a#1`;
    const held = (entry.children ?? []).flatMap(elementsOf).map(({ key }) => key);
    assert.ok([`${line}/landed`, `${line}/pull`, `${line}/version`].every((key) => held.includes(key)));
    assert.deepEqual(at(`${line}/pull`, ...(entry.children ?? [])).action, {
      kind: "openLink",
      href: "https://github.com/o/a/pull/4",
    });
    assert.deepEqual([other.subject, other.text], ["week:p/c:2026-W44", "p/c · week 44 of 2026"]);
    assert.equal(other.children?.map(wordsOf)[0], "26 Oct to 1 Nov 2026 · 1 run landed");
  });
});
