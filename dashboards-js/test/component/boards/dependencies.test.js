// Holds src/boards/dependencies.js: the build states, the localities and the holds, what an issue's or a unit's data
// says of each, the lines of what waits on what, and the entries of the Legend that explains them.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BUILDS,
  HOLDS,
  LOCALITIES,
  blockersOf,
  blocksLines,
  buildOf,
  closedWord,
  dependencyEntries,
  dependencyState,
  identityIn,
  localityOf,
  nameOf,
  waitsOnLines,
} from "../../../src/boards/dependencies.js";
import { rowOf } from "./runs/models.js";
import { at, keys, lines, looks, wordsOf } from "./trees.js";

/** @type {import("../../../src/boards/parts.js").Place} */
const PLACE = { prefix: "", repo: "o/r", boardOf: () => undefined };

/** @param {import("../../../src/elements/types.js").BoardElement | undefined} element */
const drawn = (element) => element && `${element.kind} ${wordsOf(element)}`;

describe("src/boards/dependencies.js", () => {
  it("shows each build state, locality and hold with its glyph, its word and its tone", () => {
    assert.deepEqual(looks(BUILDS), [
      "blocking: ⊘ blocking, warning",
      "clear: ✓ clear, good",
      "pre-built: ◼ pre-built, neutral",
      "dropped: ✕ dropped, critical",
    ]);
    assert.deepEqual(looks(LOCALITIES), [
      "local-repository: ⌂ repo, locality-repository",
      "local-organization: ◇ org, locality-organization",
      "local-parent-org: △ parent org, locality-parent-organization",
      "external: ↗ external, locality-external",
    ]);
    assert.deepEqual(looks(HOLDS), ["blocks: ⊘ blocks, warning", "enables: → enables, good"]);
    for (const table of [BUILDS, LOCALITIES, HOLDS]) {
      assert.ok(Object.isFrozen(table) && Object.values(table).every(Object.isFrozen));
    }
  });

  it("says why an issue is closed, and nothing of an open one", () => {
    assert.equal(closedWord("CLOSED", "NOT_PLANNED"), "closed · not planned");
    assert.equal(closedWord("CLOSED", "DUPLICATE"), "closed · duplicate");
    assert.equal(closedWord("CLOSED", "COMPLETED"), "closed");
    assert.equal(closedWord("CLOSED", undefined), "closed");
    assert.equal(closedWord("OPEN", "NOT_PLANNED"), undefined);
    assert.equal(closedWord(undefined, undefined), undefined);
  });

  it("reads a locality from the repository where none is recorded, and none where the data says none", () => {
    /** @param {object} fields */
    const locality = (fields) => {
      const [dependency] = rowOf({ waitsOn: [{ issue: 2, ...fields }] }).waitsOn;
      return dependency === undefined ? undefined : localityOf(dependency, "o/r");
    };
    assert.deepEqual(locality({}), { key: "local-repository" });
    assert.deepEqual(locality({ repo: "o/lib" }), { key: "local-organization" });
    assert.equal(locality({ repo: "p/lib" }), undefined);
    assert.equal(locality({ locality: null }), undefined);
    assert.equal(locality({ locality: "odd" }), undefined);
    assert.deepEqual(locality({ locality: "local-parent-org" }), { key: "local-parent-org" });
    assert.deepEqual(locality({ locality: "external-p" }), { key: "external", name: "p" });
    assert.deepEqual(locality({ locality: "external-" }), { key: "external" });
    assert.deepEqual(locality({ locality: "external" }), { key: "external" });
  });

  it("reads the locality of a unit with no issue as an issue's", () => {
    assert.deepEqual(localityOf({ unit: 3 }, "o/r"), { key: "local-repository" });
    assert.deepEqual(localityOf({ unit: 3, repo: "o/lib" }, "o/r"), { key: "local-organization" });
    assert.deepEqual(localityOf({ unit: 3, locality: "external" }, "o/r"), { key: "external" });
  });

  it("reads a build state that is recorded and known", () => {
    assert.equal(buildOf({ issue: 2, build: "blocking" }), "blocking");
    assert.equal(buildOf({ issue: 2, build: "odd" }), undefined);
    assert.equal(buildOf({ issue: 2 }), undefined);
  });

  it("identifies and names an issue, or a unit that has none", () => {
    const named = [
      { issue: 5 },
      { issue: 5, repo: "o/lib" },
      { unit: 3, slug: "a" },
      { slug: "a" },
      { unit: 3 },
    ];
    assert.deepEqual(
      named.map((one) => identityIn(one, "o/r")),
      ["#5", "o/lib#5", "unit-3", "slug-a", "unit-3"],
    );
    assert.deepEqual(
      named.map((one) => drawn(nameOf("k", one, PLACE))),
      ["Chip #5", "Chip lib#5", "Text a", "Text a", "Text unit 3"],
    );
  });

  it("draws each blocker by its identity", () => {
    /** @param {readonly import("../../../src/boards/types.js").Named[]} blockers */
    const drawnKeys = (blockers) => blockersOf("k", blockers, PLACE).map(({ key }) => key);
    assert.deepEqual(drawnKeys([]), []);
    assert.deepEqual(drawnKeys([{ issue: 5 }]), ["k/#5"]);
    assert.deepEqual(drawnKeys([{ issue: 5 }, { unit: 3 }]), ["k/#5", "k/unit-3"]);
  });

  it("draws a dependency's build state and its locality, both or the one there is", () => {
    assert.deepEqual(dependencyState("k", { issue: 2, build: "blocking" }, "o/r"), {
      kind: "DualStatePill",
      key: "k",
      first: { text: "blocking", glyph: "⊘", tone: "warning" },
      second: { text: "repo", glyph: "⌂", tone: "locality-repository" },
    });
    const build = dependencyState("k", { issue: 2, build: "blocking", locality: null }, "o/r");
    assert.equal(drawn(build), "Pill ⊘ blocking");
    assert.equal(drawn(dependencyState("k", { issue: 2 }, "o/r")), "Tag ⌂ repo");
    assert.equal(dependencyState("k", { issue: 2, locality: null }, "o/r"), undefined);
  });

  it("draws what waits on what: the name, the state, why it is so, and how it was closed", () => {
    assert.deepEqual(waitsOnLines("k", [], PLACE), []);
    const [closed, unit] = waitsOnLines(
      "k",
      [
        { issue: 5, state: "CLOSED", stateReason: "NOT_PLANNED", locality: null, build: "dropped", why: "no rule" },
        { unit: 3, slug: "a" },
      ],
      PLACE,
    );
    assert.deepEqual(lines(closed), ["#5", "✕ dropped", "no rule", "closed · not planned"]);
    assert.deepEqual(keys(closed), ["k/#5/number", "k/#5/state", "k/#5/why", "k/#5/closed"]);
    assert.deepEqual(keys(unit), ["k/unit-3/number", "k/unit-3/state"]);
    /** @param {Partial<import("../../../src/boards/types.js").Dependency>} fields */
    const said = (fields) =>
      lines(waitsOnLines("k", [{ issue: 5, state: "CLOSED", locality: null, ...fields }], PLACE)[0]);
    assert.deepEqual(said({ build: "clear" }), ["#5", "✓ clear"]);
    assert.deepEqual(said({ build: "clear", stateReason: "NOT_PLANNED" }), ["#5", "✓ clear", "closed · not planned"]);
    assert.deepEqual(said({ build: "blocking" }), ["#5", "⊘ blocking", "closed"]);
    assert.deepEqual(said({ via: "#7" }), ["#5", "a duplicate: the state of #7", "closed"]);
    assert.deepEqual(at("k/unit-3/number", unit), { kind: "Text", key: "k/unit-3/number", text: "a" });
  });

  it("draws what is held up, with what the issue does to it", () => {
    assert.deepEqual(blocksLines("k", [], () => "blocks", PLACE), []);
    const [line] = blocksLines("k", [{ issue: 5 }], () => "enables", PLACE);
    assert.deepEqual(lines(line), ["#5", "→ enables"]);
    assert.deepEqual(keys(line), ["k/#5/number", "k/#5/hold"]);
  });

  it("explains the dependencies drawn", () => {
    /** @param {Partial<Parameters<typeof dependencyEntries>[1]>} fields */
    const entries = (fields) =>
      dependencyEntries("k", { waitsOn: [], holds: new Set(), blocked: false, ...fields }, "o/r");
    const waiting = entries({ waitsOn: [{ issue: 2, build: "clear" }] });
    assert.deepEqual(waiting.map(({ key }) => key), ["k/build-clear", "k/locality-local-repository"]);
    assert.deepEqual(waiting.map(wordsOf), [
      "✓ clear, a dependency's build state: its code is merged",
      "⌂ repo, a dependency's locality: this repository",
    ]);
    const [external] = entries({ waitsOn: [{ issue: 2, locality: "external-p" }] });
    assert.equal(
      external && wordsOf(external),
      "↗ external · name, a dependency's locality: outside both organizations, named by its owner",
    );
    const [unruled] = entries({ waitsOn: [{ issue: 2, locality: null, why: "x" }] });
    assert.equal(unruled && wordsOf(unruled), "a dependency with no build state or locality drawn: no rule fits");
    const holds = entries({ holds: new Set(["blocks"]) });
    assert.deepEqual(holds.map((entry) => [entry.key, wordsOf(entry)]), [
      ["k/hold-blocks", "⊘ blocks, this issue is still open: it holds these issues up"],
    ]);
    assert.deepEqual(entries({ blocked: true }).map((entry) => [entry.key, wordsOf(entry)]), [
      ["k/blocked", "⊘ blocked by #n, a blocker of the next unit has not landed"],
    ]);
    assert.deepEqual(entries({}), []);
  });
});
