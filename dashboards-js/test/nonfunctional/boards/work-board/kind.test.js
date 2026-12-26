// Holds the repository work board's kind for data at fault and data of great size: whatever stands at any place of a
// board's data, it gives a valid tree or the data's problems and never throws; and a board of a thousand issues, one
// of a long chain of waits, one of waits in a long loop and two in which every issue waits on many are each made and
// validated in seconds.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { workBoard } from "../../../../src/boards/work-board/kind.js";
import { validate } from "../../../../src/elements/validate.js";
import { fixtureBoards } from "../../../gating/boards/support.js";

/** @typedef {readonly (string | number)[]} Path */

// The rules of the problems the kind gives.
const RULES = new Set(["data-document", "field-required", "field-type", "field-form", "entry-once", "tree-depth"]);
// What stands in a field's place, each once: a value of every type, and strings of odd forms.
const ODD = [
  null,
  true,
  -1.5,
  "a",
  [],
  {},
  "",
  "`#1` ``o/r#2 #0 `",
  "x".repeat(50_000),
  "../../../../x/dashboard.html",
  "file:///C:/x/dashboard.html",
  "\ud800",
];

/**
 * A place of each distinct form in a JSON value, the index of a list counted as one place.
 * @param {unknown} value
 * @returns {readonly Path[]}
 */
function placesOf(value) {
  /** @type {Map<string, Path>} */
  const places = new Map();
  /** @param {unknown} held @param {Path} path @param {string} form */
  const visit = (held, path, form) => {
    if (typeof held !== "object" || held === null) {
      return;
    }
    for (const [name, inner] of Object.entries(held)) {
      const step = Array.isArray(held) ? Number(name) : name;
      const at = `${form}/${Array.isArray(held) ? "*" : name}`;
      if (!places.has(at)) {
        places.set(at, [...path, step]);
      }
      visit(inner, [...path, step], at);
    }
  };
  visit(value, [], "");
  return [...places.values()];
}

/**
 * A JSON value with one place changed.
 * @param {unknown} value
 * @param {Path} path
 * @param {(holder: Record<string | number, unknown>, name: string | number) => void} change
 * @returns {unknown}
 */
function changed(value, path, change) {
  const copy = structuredClone(value);
  let holder = /** @type {Record<string | number, unknown>} */ (copy);
  for (const step of path.slice(0, -1)) {
    holder = /** @type {Record<string | number, unknown>} */ (holder[step]);
  }
  change(holder, path.at(-1) ?? "");
  return copy;
}

/**
 * Whether a JSON Pointer leads to a place of a JSON value.
 * @param {unknown} value
 * @param {string} at
 */
function leads(value, at) {
  let held = value;
  for (const step of at.split("/").slice(1).map((name) => name.replaceAll("~1", "/").replaceAll("~0", "~"))) {
    if (typeof held !== "object" || held === null || !Object.hasOwn(held, step)) {
      return false;
    }
    held = /** @type {Record<string, unknown>} */ (held)[step];
  }
  return true;
}

describe("src/boards/work-board/kind.js, faults and size", () => {
  it("gives a valid tree or problems for data damaged at any place", () => {
    const [data] = fixtureBoards("work-board").at(-1)?.documents() ?? [];
    const places = placesOf(data);
    assert.ok(places.length > 100, `${places.length} places`);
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
        const made = workBoard.makeTree([document]);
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
   * The tree of a board of these Rows, made and validated within the limit.
   * @param {readonly object[]} rows
   */
  const make = (rows) => {
    const began = performance.now();
    const made = workBoard.makeTree([{ schema: "work-board/1", repo: "o/r", generated: "2027-03-01T00:00:00Z", rows }]);
    assert.ok(made.success);
    assert.deepEqual(validate(made.value), []);
    const took = performance.now() - began;
    assert.ok(took < LIMIT, `it took ${Math.round(took)} ms`);
    return made.value;
  };

  it("makes a board of 1,000 issues, 32 levels deep, in a stated time", () => {
    const start = Date.UTC(2026, 0, 1);
    /** @param {number} hour */
    // Milliseconds in an hour.
    const stamp = (hour) => new Date(start + hour * 3_600_000).toISOString().replace(".000Z", "Z");
    const rows = Array.from({ length: 1000 }, (_, index) => ({
      issue: index + 1,
      title: `Issue ${index + 1}: a change of ordinary size`,
      status: index % 3 === 0 ? "building" : "landed",
      created: stamp(index * 10).slice(0, 10),
      ...(index > 0 && index < 32 ? { parent: index } : {}),
      ...(index % 3 === 0 ? {} : { landed: { pr: 2000 + index, date: stamp(index * 10 + 9) } }),
      qa: [{ pass: 1, verdict: "approved", findings: { code: 2 } }],
      waitsOn:
        index % 10 === 9 ? [{ issue: index, state: "OPEN", build: "blocking", locality: "local-repository" }] : [],
      run: {
        rows: 5,
        asBuilt: { "as-planned": 5 },
        qa: [{ pass: 1, verdict: "approved", findings: { code: 2 } }],
        visits: Array.from({ length: 8 }, (_unused, visit) => ({
          step: "implementation",
          family: "build",
          from: stamp(index * 10 + visit),
          to: stamp(index * 10 + visit + 1),
        })),
      },
    }));
    assert.equal(make(rows).inspector?.filter(({ subject }) => subject.startsWith("o/r#")).length, 1000);
  });

  for (const [name, loop] of /** @type {const} */ ([
    ["a chain", false],
    ["a chain that loops behind its first", true],
  ])) {
    it(`makes a board of 100 issues that wait in ${name}, in a stated time`, () => {
      const rows = Array.from({ length: 100 }, (_, index) => ({
        issue: index + 1,
        status: "building",
        waitsOn: [...(index > 0 ? [index] : []), ...(loop && index === 1 ? [100] : [])].map((issue) => ({
          issue,
          state: "OPEN",
        })),
      }));
      const made = make(rows);
      assert.ok(made.tabs?.some(({ text }) => text === "Blocking"));
    });
  }

  for (const [name, count, waits] of /** @type {const} */ ([
    ["every issue before them", 100, (/** @type {number} */ issue, /** @type {number} */ other) => other < issue],
    ["every other", 60, (/** @type {number} */ issue, /** @type {number} */ other) => other !== issue],
  ])) {
    it(`makes a board of ${count} issues that wait on ${name}, in a stated time`, () => {
      const numbers = Array.from({ length: count }, (_, index) => index + 1);
      const rows = numbers.map((issue) => ({
        issue,
        status: "building",
        waitsOn: numbers.filter((other) => waits(issue, other)).map((other) => ({ issue: other, state: "OPEN" })),
      }));
      const made = make(rows);
      assert.ok(made.tabs?.some(({ text }) => text === "Blocking"));
    });
  }
});
