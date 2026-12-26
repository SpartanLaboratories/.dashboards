// Holds the org work board's kind for data at fault and data of great size: whatever stands at any place of a board's
// data, it gives a valid tree or the data's problems and never throws; and a board of forty repositories, one whose
// issues each wait on every other across repositories and one whose landings stand sixty years apart are each made and
// validated in seconds.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { orgWorkBoard } from "../../../../src/boards/org-work-board/kind.js";
import { validate } from "../../../../src/elements/validate.js";
import { fixtureBoards } from "../../../gating/boards/support.js";
import { ODD, RULES, changed, leads, placesOf } from "../support.js";

/** @typedef {import("../support.js").Path} Path */

/**
 * The places of an org work board's data that are damaged: every one but those deeper in a repository's own data than
 * its fields, which the repository work board's cases damage, and one alone of those that a repository's entry holds in
 * the board's list and in an organization's.
 * @param {unknown} data
 * @returns {readonly Path[]}
 */
function orgPlacesOf(data) {
  /** @type {Map<string, Path>} */
  const places = new Map();
  for (const path of placesOf(data)) {
    const inBoard = path.indexOf("board");
    // A repository's entry in an organization's list is given the form of one in the board's own, so that the first met
    // stands for both.
    const entry = path[0] === "organizations" && path[2] === "repositories" ? path.slice(2) : path;
    const form = entry.map((step) => (typeof step === "number" ? "*" : step)).join("/");
    // Outside a repository's own data every place is taken; within it, the data itself and its fields alone.
    if ((inBoard === -1 || path.length <= inBoard + 2) && !places.has(form)) {
      places.set(form, path);
    }
  }
  return [...places.values()];
}

describe("src/boards/org-work-board/kind.js, faults and size", () => {
  it("gives a valid tree or problems for data damaged at any place", () => {
    const [data] = fixtureBoards("org-work-board").at(-1)?.documents() ?? [];
    const places = orgPlacesOf(data);
    assert.ok(places.length > 50, `${places.length} places`);
    let trees = 0;
    let refusals = 0;
    for (const path of places) {
      const damaged = [
        changed(data, path, (holder, name) => {
          if (Array.isArray(holder)) {
            holder.splice(Number(name), 1);
          } else {
            delete holder[name];
          }
        }),
        ...ODD.map((odd) =>
          changed(data, path, (holder, name) => {
            holder[name] = odd;
          }),
        ),
      ];
      damaged.forEach((document, index) => {
        const where = `/${path.join("/")}, change ${index}`;
        const made = orgWorkBoard.makeTree([document]);
        if (made.success) {
          trees += 1;
          assert.deepEqual(validate(made.value), [], where);
        } else {
          refusals += 1;
          assert.ok(made.problems.length > 0, where);
          for (const { rule, at } of made.problems) {
            assert.ok(rule !== undefined && RULES.has(rule), `${where}: the rule ${rule}`);
            assert.ok(leads(document, at), `${where}: ${rule} at ${at}`);
          }
        }
      });
    }
    assert.ok(trees > 0 && refusals > 0, `${trees} trees, ${refusals} refusals`);
  });

  // In milliseconds, far above what each takes, a second or two, on the slowest machine that runs it.
  const LIMIT = 30_000;

  /**
   * The tree of a board of repositories with these Rows, made and validated within the limit.
   * @param {readonly (readonly object[])[]} repositories  the Rows of each, o/r1 and on
   */
  const make = (repositories) => {
    const began = performance.now();
    const made = orgWorkBoard.makeTree([
      {
        schema: "org-work-board/2",
        organization: "o",
        generated: "2031-03-01T00:00:00Z",
        repositories: repositories.map((rows, index) => ({
          owner: "o",
          name: `r${index + 1}`,
          board: { schema: "work-board/1", repo: `o/r${index + 1}`, rows },
        })),
      },
    ]);
    assert.ok(made.success);
    assert.deepEqual(validate(made.value), []);
    const took = performance.now() - began;
    assert.ok(took < LIMIT, `it took ${Math.round(took)} ms`);
    return made.value;
  };

  it("makes a board of 40 repositories in a stated time", () => {
    const start = Date.UTC(2026, 0, 1);
    // 3,600,000 milliseconds are an hour.
    /** @param {number} hour */
    const stamp = (hour) => new Date(start + hour * 3_600_000).toISOString().replace(".000Z", "Z");
    const repositories = Array.from({ length: 40 }, (_, repository) =>
      Array.from({ length: 25 }, (_unused, index) => {
        const hour = (repository * 25 + index) * 10;
        return {
          issue: index + 1,
          title: `Issue ${index + 1}: a change of ordinary size`,
          status: "landed",
          created: stamp(hour).slice(0, 10),
          landed: { pr: 2000 + index, date: stamp(hour + 9) },
          run: {
            visits: Array.from({ length: 4 }, (_visit, visit) => ({
              step: "implementation",
              family: "build",
              from: stamp(hour + visit),
              to: stamp(hour + visit + 1),
            })),
          },
        };
      }),
    );
    // An issue's entry has a subject that begins with its repository, such as o/r1#1; a day's begins with day: and a
    // week's with week:.
    assert.equal(make(repositories).inspector?.filter(({ subject }) => /^o\/r\d+#/.test(subject)).length, 1000);
  });

  it("makes a board of 60 issues in three repositories that each wait on every other, in a stated time", () => {
    const issues = Array.from({ length: 60 }, (_, index) => ({ repo: `o/r${(index % 3) + 1}`, issue: index + 1 }));
    const repositories = ["o/r1", "o/r2", "o/r3"].map((own) =>
      issues
        .filter(({ repo }) => repo === own)
        .map(({ issue }) => ({
          issue,
          status: "building",
          waitsOn: issues.filter((other) => other.issue !== issue).map((other) => ({ ...other, state: "OPEN" })),
        })),
    );
    assert.ok(make(repositories).tabs?.some(({ text }) => text === "Blocking"));
  });

  it("makes a board whose landings stand 60 years apart, in a stated time", () => {
    const rows = ["1970-01-05", "2030-01-07"].map((date, index) => ({
      issue: index + 1,
      status: "landed",
      landed: { date },
    }));
    const words = "weeks with no landing are left out between the first and the last";
    assert.ok(JSON.stringify(make([rows])).includes(words));
  });
});
