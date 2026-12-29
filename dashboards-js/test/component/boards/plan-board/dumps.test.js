// Holds src/boards/plan-board/dumps.js: the check of a dump's removals, what moved between dumps, a dump's figures and
// its key, what did not change, the new types and the entries that name them, a new interface in its Row and in its
// entry, what stands with no record, and the classes after each unit's merge with what is not drawn.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  dumpsPart,
  mergesPart,
  seamEntries,
  seamNamedBy,
  tierBadges,
} from "../../../../src/boards/plan-board/dumps.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

const KEY = "consequences/dumps";

/**
 * A changed dump's data.
 * @param {object} [fields]  its fields beside those of a dump that changed and lost nothing
 */
const changed = (fields = {}) => ({
  path: "api/a.api",
  changed: true,
  before: { lines: 10, classes: 2, members: 20 },
  after: { lines: 14, classes: 3, members: 25 },
  classes: { added: [], removed: 0 },
  members: { added: 5, removed: 0 },
  ...fields,
});

/** @param {string} path @param {number} classes @param {object} [fields] */
const still = (path, classes, fields = {}) => ({
  path,
  after: { lines: 9, classes, members: 30 },
  before: { lines: 9, classes, members: 30 },
  ...fields,
});

/**
 * The ABI dumps of an issue's board.
 * @param {readonly object[] | undefined} dumps
 * @param {object} [impact]  the consequences' other fields
 * @param {object} [fields]  the board's other fields
 * @returns {readonly BoardElement[]}
 */
const drawn = (dumps, impact = {}, fields = {}) =>
  dumpsPart(KEY, boardOf({ impact: { ...impact, ...(dumps === undefined ? {} : { dump: { dumps } }) }, ...fields }));

/** @param {readonly BoardElement[]} elements @param {string} key */
const wordsAt = (elements, key) => wordsOf(at(key, ...elements));

/** @param {readonly BoardElement[]} elements */
const keysOf = (elements) => elements.map(({ key }) => key);

/** @param {string} id @param {number} n @param {object} [dump] @param {string} [state] @param {object} [fields] */
const unit = (id, n, dump, state = "landed", fields = {}) => ({
  id,
  unit: { n, issue: 10 + n, ...(dump === undefined ? {} : { dump }) },
  ...(state === "" ? {} : { asBuilt: { state } }),
  ...fields,
});

/** @param {number} before @param {number} after @param {number} [removed] */
const figure = (before, after, removed = 0) => ({
  dumps: 1,
  changed: before !== after || removed > 0,
  lines: [10, 12],
  classes: [before, after],
  members: [40, 44],
  added: { classes: after - before + removed, members: 4 },
  removed: { classes: removed, members: 0 },
});

/** @param {readonly object[]} rows */
const merges = (rows) => mergesPart("consequences/merges", boardOf({ kind: "tracking", rows }));

describe("src/boards/plan-board/dumps.js", () => {
  it("tells the three checks apart, a loss recorded by any entry of the API that is a removal or breaking", () => {
    const lost = changed({ classes: { added: [], removed: 1 }, members: { added: 0, removed: 2 } });
    /** @param {object} dump @param {readonly object[]} api */
    const check = (dump, api) => {
      const line = at(`${KEY}/dump/api%002Fa.api/check`, ...drawn([dump], { api }));
      return [at(`${line.key}/pill`, line).tone, ...lines(line)];
    };
    assert.deepEqual(check(changed(), []), [
      "good",
      "✓ nothing removed",
      "No class or member the dump held at the base is gone.",
    ]);
    // A removal of another name records it: an entry names a surface and not its members.
    assert.deepEqual(check(lost, [{ surface: "`Other`", change: "removed" }]), [
      "warning",
      "! a recorded removal",
      "The dump lost 1 class and 2 members; an API entry records a removal or a breaking change.",
    ]);
    // So does a breaking change that is no removal.
    assert.deepEqual(check(lost, [{ surface: "`Other`", change: "changed", compat: "breaking" }]), [
      "warning",
      "! a recorded removal",
      "The dump lost 1 class and 2 members; an API entry records a removal or a breaking change.",
    ]);
    assert.deepEqual(check(lost, [{ surface: "`Other`", change: "changed" }]), [
      "critical",
      "✕ an unrecorded removal",
      "The dump lost 1 class and 2 members, and no API entry records a removal or a breaking change.",
    ]);
    const members = changed({ classes: { added: [], removed: 2 }, members: { added: 0, removed: 1 } });
    assert.equal(
      check(members, [])[2],
      "The dump lost 2 classes and 1 member, and no API entry records a removal or a breaking change.",
    );
    assert.deepEqual(keys(at(`${KEY}/dump/api%002Fa.api/check`, ...drawn([lost]))), [
      `${KEY}/dump/api%002Fa.api/check/pill`,
      `${KEY}/dump/api%002Fa.api/check/words`,
    ]);
  });

  it("counts a class that moved neither as added nor as removed, its members kept from the base", () => {
    const moved = {
      in: [{ path: "api/b.api", classes: 2, members: 7 }],
      out: [{ path: "api/c.api", classes: 1, members: 3 }],
    };
    const card = `${KEY}/dump/api%002Fa.api`;
    const elements = drawn([changed({ members: { added: 5, removed: 4 }, moved })]);
    assert.equal(
      wordsAt(elements, `${card}/moved`),
      "2 classes moved in from api/b.api, 1 class moved out to api/c.api: not counted as added or removed.",
    );
    // A move that names no other dump says how many classes, and which way.
    const unnamed = { in: [{ classes: 2, members: 7 }], out: [{ classes: 1, members: 3 }] };
    assert.equal(
      wordsAt(drawn([changed({ moved: unnamed })]), `${card}/moved`),
      "2 classes moved in, 1 class moved out: not counted as added or removed.",
    );
    const bar = at(`${card}/bar`, ...elements);
    // The members kept from the base, 20, with the 7 that moved in, without the 3 that moved out, less the 4 removed.
    assert.deepEqual(bar.kind === "Bar" ? bar.parts : [], [
      { key: `${card}/bar/base`, value: 20, text: "20 kept from the base" },
      { key: `${card}/bar/removed`, value: 4, text: "4 removed", tone: "critical" },
      { key: `${card}/bar/added`, value: 5, text: "5 added", tone: "good" },
    ]);
    // A part of 0 is left out, and with none no Bar stands.
    const plain = at(`${card}/bar`, ...drawn([changed()]));
    assert.deepEqual(
      (plain.kind === "Bar" ? plain.parts : []).map(({ key }) => key),
      [`${card}/bar/base`, `${card}/bar/added`],
    );
    const empty = drawn([changed({ before: { lines: 0, classes: 0, members: 0 }, members: { added: 0, removed: 0 } })]);
    assert.equal(
      elementsOf(at(card, ...empty)).some(({ key }) => key === `${card}/bar`),
      false,
    );
  });

  it("draws a dump new at the merge, its figures from 0, and one with no path by its place", () => {
    const fresh = { changed: true, before: null, after: { lines: 4, classes: 1, members: 2 }, members: { added: 2 } };
    const elements = drawn([still("api/b.api", 3), fresh, changed()]);
    // Numbered by its place in the data's list, the dump that did not change counted too.
    assert.deepEqual(keysOf(elements), [`${KEY}/lede`, `${KEY}/dump-at/2`, `${KEY}/dump/api%002Fa.api`, `${KEY}/same`]);
    const card = at(`${KEY}/dump-at/2`, ...elements);
    assert.deepEqual([card.kind, "text" in card ? card.text : ""], ["Card", "Dump 2"]);
    assert.deepEqual(lines(at(`${KEY}/dump-at/2/figures`, ...elements)), [
      "0 → 4 lines",
      "0 → 1 classes (+0 −0)",
      "0 → 2 members (+2 −0)",
    ]);
    assert.deepEqual(keys(at(`${KEY}/dump-at/2/figures`, ...elements)), [
      `${KEY}/dump-at/2/figures/lines`,
      `${KEY}/dump-at/2/figures/classes`,
      `${KEY}/dump-at/2/figures/members`,
    ]);
    const named = at(`${KEY}/dump/api%002Fa.api`, ...elements);
    assert.equal("text" in named ? named.text : "", "api/a.api");
    assert.deepEqual(lines(at(`${KEY}/dump/api%002Fa.api/figures`, ...elements)), [
      "10 → 14 lines",
      "2 → 3 classes (+0 −0)",
      "20 → 25 members (+5 −0)",
    ]);
    assert.equal(wordsAt(elements, `${KEY}/lede`), "The ABI dumps compared: what the public surface gained and lost.");
    // Where they were read, only with both commits.
    const read = dumpsPart(
      KEY,
      boardOf({ impact: { dump: { computed: { base: "abc1234", merge: "def5678" }, dumps: [changed()] } } }),
    );
    assert.deepEqual(lines(at(`${KEY}/lede`, ...read)), [
      "The ABI dumps compared: what the public surface gained and lost.",
      "Read from the dumps at the base abc1234 and at the merge def5678 .",
    ]);
    assert.deepEqual(
      elementsOf(at(`${KEY}/lede/read`, ...read))
        .slice(1)
        .map((element) => `${element.kind} ${element.key}`),
      [
        `Text ${KEY}/lede/read/words`,
        `CodeLabel ${KEY}/lede/read/base`,
        `Text ${KEY}/lede/read/and`,
        `CodeLabel ${KEY}/lede/read/merge`,
        `Text ${KEY}/lede/read/end`,
      ],
    );
    const half = dumpsPart(KEY, boardOf({ impact: { dump: { computed: { base: "abc1234" }, dumps: [changed()] } } }));
    assert.deepEqual(keys(at(`${KEY}/lede`, ...half)), [`${KEY}/lede/words`]);
  });

  it("says once what moved between dumps that did not change, and which did not change", () => {
    /** @param {readonly object[]} dumps @param {string} key */
    const said = (dumps, key) => {
      const elements = drawn(dumps);
      const all = elements.flatMap(elementsOf);
      return all.some((element) => element.key === key) ? wordsAt(elements, key) : undefined;
    };
    const into = (/** @type {string} */ path, /** @type {number} */ classes) => ({
      in: [{ path, classes, members: 9 }],
    });
    const out = (/** @type {string} */ path) => ({ out: [{ path, classes: 2, members: 9 }] });
    // One move between two dumps that did not change: said once, from the dump the classes moved into.
    const one = [
      still("api/b.api", 5, { moved: into("api/c.api", 2) }),
      still("api/c.api", 3, { moved: out("api/b.api") }),
    ];
    assert.equal(
      said(one, `${KEY}/moved`),
      "Moved to another module, no declaration changed: 2 classes from api/c.api to api/b.api.",
    );
    assert.equal(said(one, `${KEY}/same`), undefined);
    // Two moves.
    const two = [...one, still("api/d.api", 1, { moved: into("api/e.api", 1) })];
    assert.equal(
      said(two, `${KEY}/moved`),
      "Moved to another module, no declaration changed: " +
        "2 classes from api/c.api to api/b.api; 1 class from api/e.api to api/d.api.",
    );
    // A move into a changed dump is said by that dump's Card alone.
    const mixed = [changed({ moved: into("api/c.api", 2) }), still("api/c.api", 3, { moved: out("api/a.api") })];
    assert.equal(said(mixed, `${KEY}/moved`), undefined);
    assert.equal(
      said(mixed, `${KEY}/dump/api%002Fa.api/moved`),
      "2 classes moved in from api/c.api: not counted as added or removed.",
    );
    // A move that names no other dump, beside a changed one with no path: nothing says it is the one it came from.
    const unnamed = still("api/b.api", 5, { moved: { in: [{ classes: 2, members: 9 }] } });
    assert.equal(
      said([unnamed, changed({ path: undefined })], `${KEY}/moved`),
      "Moved to another module, no declaration changed: 2 classes to api/b.api.",
    );
    // Those with no move: beside a changed dump, one other and two others; with none changed and none moved, all.
    assert.equal(
      said([changed(), still("api/b.api", 1)], `${KEY}/same`),
      "1 other dump did not change: api/b.api 1 class; nothing added or removed.",
    );
    assert.equal(
      said([changed(), still("api/b.api", 5), still("api/c.api", 3)], `${KEY}/same`),
      "2 other dumps did not change: api/b.api 5 classes, api/c.api 3 classes; nothing added or removed.",
    );
    assert.equal(
      said([still("api/b.api", 5), still("api/c.api", 3)], `${KEY}/same`),
      "The dumps did not change: api/b.api 5 classes, api/c.api 3 classes; nothing added or removed.",
    );
    assert.equal(
      said([...one, still("api/d.api", 4)], `${KEY}/same`),
      "1 other dump did not change: api/d.api 4 classes; nothing added or removed.",
    );
  });

  it("names the new types an entry names, and those none names", () => {
    const added = ["Form", "Form$Text", "FormKt", "Key", "Length", "ReadKt"];
    const api = [
      { surface: "`Form.of(text)` and `Key`", change: "added" },
      { surface: "`Gone`, an old one", change: "added" },
      { surface: "`Inner` only", change: "added", tier: "internal" },
      { surface: "`Changed`", change: "changed" },
      { surface: "`Gone` again", change: "added" },
      // It begins with no type's name, so it names none, whatever type stands further on.
      { surface: "`fun of(text): Reader`", change: "added" },
    ];
    const card = `${KEY}/dump/api%002Fa.api`;
    const elements = drawn(
      [changed({ classes: { added, removed: 0 }, addedKinds: { final: 1, interface: 2, odd: 4 } })],
      { api },
    );
    // Three types and two facades at the top level, the nested one passed over; two of the types are named.
    assert.deepEqual(lines(at(`${card}/named`, ...elements)), [
      "Named by an entry: 2 of the 3 new top-level types (and 2 file facades for top-level functions).",
      "Not named by any entry:",
      "Length",
    ]);
    assert.deepEqual(keys(at(`${card}/named`, ...elements)), [
      `${card}/named/words`,
      `${card}/named/rest`,
      `${card}/named/type/Length`,
    ]);
    assert.equal(wordsAt(elements, `${card}/kinds`), "New classes: 2 interfaces · 1 final class.");
    // All six kinds, given out of the order they are said in, each once as one and once as several; another is left
    // out.
    /** @param {Record<string, number>} addedKinds */
    const kindsOf = (addedKinds) =>
      wordsAt(drawn([changed({ classes: { added, removed: 0 }, addedKinds })]), `${card}/kinds`);
    assert.equal(
      kindsOf({ nested: 1, odd: 4, final: 3, annotation: 1, interface: 1, open: 2, abstract: 5 }),
      "New classes: 1 interface · 5 abstract classes · 2 open classes · 3 final classes · 1 annotation class · " +
        "1 nested class.",
    );
    assert.equal(
      kindsOf({ annotation: 6, abstract: 1, odd: 1, nested: 2, open: 1, final: 1, interface: 4 }),
      "New classes: 4 interfaces · 1 abstract class · 1 open class · 1 final class · 6 annotation classes · " +
        "2 nested classes.",
    );
    // What an added entry of another tier than internal names that is no new class of a changed dump, each once.
    assert.deepEqual(lines(at(`${KEY}/other`, ...elements)), [
      "Named by an added entry, not a new class in the dump:",
      "Gone",
    ]);
    assert.deepEqual(keys(at(`${KEY}/other`, ...elements)), [`${KEY}/other/words`, `${KEY}/other/type/Gone`]);
    // One type, all named: neither the facades nor the rest are said.
    const one = drawn([changed({ classes: { added: ["Key"], removed: 0 } })], { api });
    assert.deepEqual(lines(at(`${card}/named`, ...one)), ["Named by an entry: 1 of the 1 new top-level type."]);
    // Two classes of one name, in two packages: the figure counts both, and the name is said and counted once.
    const both = ["Key", "Length", "Length", "ReadKt", "ReadKt"];
    const twice = drawn([changed({ classes: { added: both, removed: 0 } })], { api });
    assert.equal(wordsAt(twice, `${card}/figures/classes`), "2 → 3 classes (+5 −0)");
    assert.deepEqual(lines(at(`${card}/named`, ...twice)), [
      "Named by an entry: 1 of the 2 new top-level types (and 1 file facade for top-level functions).",
      "Not named by any entry:",
      "Length",
    ]);
    // No new class: neither their kinds, nor who names them, nor another entry's is said.
    const none = drawn([changed()], { api: [] });
    assert.equal(
      none.flatMap(elementsOf).some(({ key }) => [`${card}/kinds`, `${card}/named`, `${KEY}/other`].includes(key)),
      false,
    );
  });

  it(
    "says of a new interface who supplies, takes and returns it, its tiers, its gate and what the dump cannot show, " +
      "in its Row and in its entry",
    () => {
      const seams = [
        {
          name: "Form",
          kind: "interface",
          members: 3,
          implementations: [
            { name: "Form.Text", nested: true, isNew: true },
            { name: "PlainForm", nested: false },
          ],
          takenBy: ["Vault.write"],
          returnedBy: ["Vault.form"],
        },
        { name: "Gated", kind: "abstract", members: 1 },
        { name: "Open", kind: "odd", members: 0 },
        { name: "Unnamed" },
      ];
      const api = [
        { surface: "`Form`", change: "added", tier: "stable-core", extendTier: "closed", system: "core" },
        {
          surface: "`Gated`",
          change: "added",
          tier: "experimental",
          extendTier: "experimental",
          summary: "Behind `@SubclassOptInRequired(Unstable::class)`, for now.",
        },
        { surface: "`Open`", change: "changed", extendTier: "supported-extension" },
        { surface: "`Open`", change: "added", extendTier: "supported-extension" },
      ];
      const dump = { computed: { base: "abc1234", merge: "def5678" }, dumps: [changed({ seams })] };
      const board = boardOf({ systems: [{ slug: "core", name: "Core", slot: 3 }], impact: { api, dump } });
      const elements = dumpsPart(KEY, board);
      const card = `${KEY}/dump/api%002Fa.api`;
      assert.deepEqual(keys(at(`${card}/seams`, ...elements)), [
        `${card}/seams/label`,
        `${card}/seams/seam/Form`,
        `${card}/seams/seam/Gated`,
        `${card}/seams/seam/Open`,
        `${card}/seams/seam/Unnamed`,
      ]);
      assert.equal(wordsAt(elements, `${card}/seams/label`), "New interfaces and abstract classes");
      /** @param {string} name */
      const row = (name) => {
        const one = at(`${card}/seams/seam/${name}`, ...elements);
        return [one.kind, one.tone, one.subject, ...lines(one)];
      };
      // No gap: its entry states its tiers, and nothing can implement it.
      assert.deepEqual(row("Form"), [
        "Row",
        "system-3",
        "seam:api%002Fa.api/Form",
        "Supplied implementations .Text new PlainForm",
        "What it is interface · 3 members call · Stable Core implement · closed",
        "Taken by Vault.write Vault.form ↩",
      ]);
      // A gate its entry names, which the dump does not record.
      assert.deepEqual(row("Gated"), [
        "Row",
        undefined,
        "seam:api%002Fa.api/Gated",
        "Supplied implementations none supplied",
        "What it is abstract class · 1 member call · Experimental implement · Experimental " +
          "@SubclassOptInRequired(Unstable::class) ⚠ gap: the dump does not record this gate",
        "Taken by no member of the dump takes it",
      ]);
      // An entry that lets it be implemented and names no gate: the first added entry that names it.
      assert.equal(
        wordsAt(elements, `${card}/seams/seam/Open/what`),
        "What it is odd · 0 members call · not stated ? implement · Supported Extension " +
          "⚠ gap: the dump does not record an opt-in gate, and its entry names none",
      );
      // No entry names it.
      assert.equal(
        wordsAt(elements, `${card}/seams/seam/Unnamed/what`),
        "What it is type · 0 members call · not stated ? implement · not stated ? " +
          "⚠ gap: no API entry names it, so its tiers are not stated",
      );
      assert.deepEqual(
        elementsOf(at(`${card}/seams/seam/Form`, ...elements))
          .slice(1)
          .map((element) => `${element.kind} ${element.key.slice(`${card}/seams/seam/Form`.length)}`),
        [
          "Cell /supplied",
          "Group /supplied/1",
          "CodeLabel /supplied/1/name",
          "Tag /supplied/1/new",
          "Group /supplied/2",
          "CodeLabel /supplied/2/name",
          "Cell /what",
          "Text /what/words",
          "Badge /what/call",
          "Badge /what/implement",
          "Cell /taken",
          "CodeLabel /taken/1",
          "CodeLabel /taken/2",
        ],
      );
      assert.equal(at(`${card}/seams/seam/Gated/what/gate`, ...elements).kind, "CodeLabel");
      // Its entry in the inspector.
      const entries = seamEntries(board);
      assert.deepEqual(
        entries.map(({ subject, text }) => [subject, text]),
        [
          ["seam:api%002Fa.api/Form", "Form"],
          ["seam:api%002Fa.api/Gated", "Gated"],
          ["seam:api%002Fa.api/Open", "Open"],
          ["seam:api%002Fa.api/Unnamed", "Unnamed"],
        ],
      );
      const [form, gated, open, unnamed] = entries.map(({ children = [] }) => children);
      const key = "about/seam/api%002Fa.api/Form";
      assert.deepEqual((form ?? []).map(wordsOf), [
        "call · Stable Core implement · closed",
        "Interface new in api/a.api, with 3 members in the dump.",
        "Supplied implementations Form.Text (new) PlainForm",
        "Taken by Vault.write",
        "Returned by Vault.form",
        "Its opt-in gate the dump records none, and its API entry names none",
        "Its API entry Form",
        "Read from the dumps at the base abc1234 and at the merge def5678 .",
      ]);
      assert.deepEqual(
        (form ?? []).map((one) => one.key),
        [
          `${key}/line`,
          `${key}/words`,
          `${key}/supplied`,
          `${key}/taken`,
          `${key}/returned`,
          `${key}/gate`,
          `${key}/entry`,
          `${key}/read`,
        ],
      );
      const named = at(`${key}/entry/name`, ...(form ?? []));
      assert.deepEqual(
        [named.subject, named.action],
        ["consequence:api/1", { kind: "select", keys: ["consequence:api/1"] }],
      );
      assert.deepEqual((gated ?? []).map(wordsOf), [
        "call · Experimental implement · Experimental",
        "Abstract class new in api/a.api, with 1 member in the dump.",
        "Supplied implementations none in the dump",
        "Taken by no member of the dump takes it",
        "Its opt-in gate @SubclassOptInRequired(Unstable::class), as its API entry names it; " +
          "the dump does not record it",
        "Its API entry Gated",
        "Read from the dumps at the base abc1234 and at the merge def5678 .",
      ]);
      assert.equal(wordsOf(at("about/seam/api%002Fa.api/Open/entry", ...(open ?? []))), "Its API entry Open");
      assert.equal(at("about/seam/api%002Fa.api/Open/entry/name", ...(open ?? [])).subject, "consequence:api/4");
      assert.deepEqual((unnamed ?? []).slice(-3, -1).map(wordsOf), [
        "Its opt-in gate the dump records none",
        "Its API entry no API entry names it",
      ]);
      // The Badge of the tier to implement it carries the interface as its subject, where its entry names one.
      const [first, , third, fourth] = board.weighed?.sections.api ?? [];
      assert.ok(first !== undefined && third !== undefined && fourth !== undefined);
      assert.equal(seamNamedBy(first, board), "seam:api%002Fa.api/Form");
      assert.equal(seamNamedBy(third, board), undefined);
      assert.equal(seamNamedBy(fourth, board), "seam:api%002Fa.api/Open");
      assert.deepEqual(tierBadges("k", first.entry, "seam:x/Form"), [
        { kind: "Badge", key: "k/call", text: "call · Stable Core" },
        { kind: "Badge", key: "k/implement", subject: "seam:x/Form", text: "implement · closed" },
      ]);
      assert.deepEqual(
        tierBadges("k", undefined).map(({ text }) => text),
        ["call · not stated ?", "implement · not stated ?"],
      );
    },
  );

  it("says what stands where no dump is recorded", () => {
    // No record: said once the board has landed, and nothing before.
    assert.deepEqual(
      drawn(undefined, {}, { status: "built" }).map((one) => [one.key, wordsOf(one)]),
      [[`${KEY}/none`, "The ABI dumps' change is not recorded on this board."]],
    );
    assert.deepEqual(drawn(undefined, {}, { wip: { step: "implementation" } }), []);
    assert.deepEqual(drawn(undefined), []);
    // An empty list.
    assert.deepEqual(
      drawn([]).map((one) => [one.key, wordsOf(one)]),
      [[`${KEY}/none`, "No ABI dump in this repository: no figure to draw and nothing for the check to compare."]],
    );
    // None changed: one Card, with the check that nothing was removed.
    const board = boardOf({
      impact: { dump: { computed: { base: "abc1234", merge: "def5678" }, dumps: [still("api/b.api", 5)] } },
    });
    const [card, ...others] = dumpsPart(KEY, board);
    assert.deepEqual(others, []);
    assert.deepEqual(
      [card?.kind, card?.key, card !== undefined && "text" in card ? card.text : ""],
      ["Card", `${KEY}/card`, "The ABI dumps"],
    );
    assert.deepEqual(lines(card), [
      "The dumps did not change: api/b.api 5 classes; nothing added or removed.",
      "Read from the dumps at the base abc1234 and at the merge def5678 .",
      "✓ nothing removed No class or member the dump held at the base is gone.",
    ]);
    assert.deepEqual(keys(card), [`${KEY}/same`, `${KEY}/read`, `${KEY}/check`]);
    // A board that records no consequences, and a tracking issue's board, draw none.
    assert.deepEqual(dumpsPart(KEY, boardOf({ status: "built" })), []);
    assert.deepEqual(dumpsPart(KEY, boardOf({ kind: "tracking", status: "built", impact: {} })), []);
  });

  it("draws the classes after each merge only where two units changed a dump", () => {
    const one = [unit("a", 1, figure(10, 12)), unit("b", 2, figure(12, 12))];
    assert.deepEqual(merges(one), []);
    const rows = [...one, unit("c", 3, figure(12, 15, 1), "landed", { name: "The `third`", system: "core" })];
    const board = boardOf({ kind: "tracking", systems: [{ slug: "core", name: "Core", slot: 3 }], rows });
    const elements = mergesPart("consequences/merges", board);
    const key = "consequences/merges";
    assert.deepEqual(keysOf(elements), [`${key}/lede`, `${key}/unit/a`, `${key}/unit/b`, `${key}/unit/c`]);
    assert.equal(
      wordsAt(elements, `${key}/lede`),
      "The classes in the ABI dumps after each unit's merge, in landing order: 2 of 3 units drawn changed a dump.",
    );
    const third = at(`${key}/unit/c`, ...elements);
    assert.deepEqual(
      [third.kind, third.tone, third.subject, third.action, "text" in third ? third.text : ""],
      ["Row", "system-3", "o/r#13", { kind: "select", keys: ["o/r#13"] }, "3. The third"],
    );
    assert.deepEqual(lines(third), ["Classes 12 → 15", "Its merge +4 −1", "Against the others"]);
    assert.deepEqual(lines(at(`${key}/unit/b`, ...elements)), [
      "Classes 12",
      "Its merge the dumps did not change",
      "Against the others",
    ]);
    assert.deepEqual(keys(third), [`${key}/unit/c/classes`, `${key}/unit/c/merge`, `${key}/unit/c/others`]);
    /** @param {string} id */
    const parts = (id) => {
      const bar = at(`${key}/unit/${id}/bar`, ...elements);
      return bar.kind === "Bar" ? bar.parts : [];
    };
    // One scale over every unit drawn: the longest Bar sets it, and has nothing left over.
    assert.deepEqual(parts("c"), [
      { key: `${key}/unit/c/bar/base`, value: 11, text: "11 kept from the unit's base" },
      { key: `${key}/unit/c/bar/removed`, value: 1, text: "1 removed", tone: "critical" },
      { key: `${key}/unit/c/bar/added`, value: 4, text: "4 added", tone: "good" },
    ]);
    assert.deepEqual(parts("a"), [
      { key: `${key}/unit/a/bar/base`, value: 10, text: "10 kept from the unit's base" },
      { key: `${key}/unit/a/bar/added`, value: 2, text: "2 added", tone: "good" },
      { key: `${key}/unit/a/bar/rest`, value: 4, tone: "background" },
    ]);
    assert.deepEqual(parts("b"), [
      { key: `${key}/unit/b/bar/base`, value: 12, text: "12 kept from the unit's base" },
      { key: `${key}/unit/b/bar/rest`, value: 4, tone: "background" },
    ]);
    // An issue's board draws none.
    assert.deepEqual(mergesPart(key, boardOf({ rows })), []);
  });

  it("says where a unit's base differs from the count after the one before it", () => {
    const rows = [
      unit("a", 1, figure(10, 12)),
      unit("b", 2, figure(12, 14)),
      unit("c", 3),
      unit("d", 4, figure(15, 16)),
      unit("e", 5, figure(16, 16)),
    ];
    const elements = merges(rows);
    /** @param {string} id */
    const classes = (id) => lines(at(`consequences/merges/unit/${id}/classes`, ...elements));
    // Alike: nothing is said.
    assert.deepEqual(classes("a"), ["10 → 12"]);
    assert.deepEqual(classes("b"), ["12 → 14"]);
    // Apart, after a unit with no figure: compared with the unit drawn before it.
    assert.deepEqual(classes("d"), [
      "15 → 16",
      "15 at its base, 14 after the unit before it: something else changed the dumps between them",
    ]);
    assert.deepEqual(classes("e"), ["16"]);
    assert.deepEqual(keys(at("consequences/merges/unit/d/classes", ...elements)), [
      "consequences/merges/unit/d/classes/count",
      "consequences/merges/unit/d/break",
    ]);
  });

  it("names the units not drawn by their reason, and none that will never land", () => {
    const none = { ...figure(0, 0), dumps: 0, changed: false };
    const rows = [
      unit("a", 1, figure(10, 12)),
      unit("b", 2, figure(12, 14)),
      unit("c", 3),
      unit("d", 4, none),
      unit("e", 5, undefined, ""),
      unit("f", 6, undefined, ""),
      unit("g", 7, undefined, "dropped"),
      unit("h", 8, undefined, "deferred"),
      unit("i", 9, undefined, "", { verdict: { kind: "leave", summary: "It stays." } }),
      { id: "j", unit: { n: 10 }, asBuilt: { state: "landed" } },
      // Rows that are no unit are none of these.
      { id: "k", asBuilt: { state: "landed" } },
      { id: "l" },
    ];
    const elements = merges(rows);
    const key = "consequences/merges/missing";
    assert.deepEqual(lines(at(key, ...elements)), [
      "Not drawn:",
      "not recorded for",
      "#13",
      "j",
      "no ABI dump at the merge of",
      "#14",
      "2 units still to land",
    ]);
    assert.deepEqual(keys(at(key, ...elements)), [
      `${key}/words`,
      `${key}/unrecorded`,
      `${key}/unit/c`,
      `${key}/unit/j`,
      `${key}/without`,
      `${key}/unit/d`,
      `${key}/to-land`,
    ]);
    assert.equal(at(`${key}/unit/c`, ...elements).kind, "Chip");
    assert.equal(at(`${key}/unit/j`, ...elements).kind, "Text");
    // One still to land; and with every unit drawn, nothing is said.
    const one = merges(rows.filter(({ id }) => id !== "f"));
    assert.equal(wordsAt(one, `${key}/to-land`), "1 unit still to land");
    assert.equal(
      merges(rows.slice(0, 2)).some((element) => element.key === key),
      false,
    );
  });

  it("draws a dump, and an interface of one, once, the first that names it", () => {
    const first = changed({
      after: { lines: 14, classes: 3, members: 25 },
      seams: [
        { name: "Form", members: 1 },
        { name: "Form", members: 2 },
      ],
    });
    const second = changed({ after: { lines: 99, classes: 9, members: 99 }, seams: [{ name: "Other" }] });
    const board = boardOf({ impact: { dump: { dumps: [first, second, { changed: true }, { changed: true }] } } });
    const elements = dumpsPart(KEY, board);
    // Two of one path: the first stands; two with no path are two dumps, each by its place.
    assert.deepEqual(keysOf(elements), [
      `${KEY}/lede`,
      `${KEY}/dump/api%002Fa.api`,
      `${KEY}/dump-at/3`,
      `${KEY}/dump-at/4`,
    ]);
    assert.equal(wordsAt(elements, `${KEY}/dump/api%002Fa.api/figures/lines`), "10 → 14 lines");
    // Two of one name in a dump: the first.
    assert.deepEqual(keys(at(`${KEY}/dump/api%002Fa.api/seams`, ...elements)), [
      `${KEY}/dump/api%002Fa.api/seams/label`,
      `${KEY}/dump/api%002Fa.api/seams/seam/Form`,
    ]);
    assert.equal(wordsAt(elements, `${KEY}/dump/api%002Fa.api/seams/seam/Form/what/words`), "type · 1 member");
    assert.deepEqual(
      seamEntries(board).map(({ subject }) => subject),
      ["seam:api%002Fa.api/Form"],
    );
    // A dump with no path is known by its place, apart from one whose path is the words it is drawn by.
    const placed = boardOf({
      impact: {
        api: [{ surface: "`Port` and `Key`", change: "added" }],
        dump: {
          dumps: [
            changed({ path: "Dump 2", seams: [{ name: "Form" }] }),
            { changed: true, seams: [{ name: "Form" }, { name: "Port" }, { name: "Key" }] },
          ],
        },
      },
    });
    const cards = dumpsPart(KEY, placed);
    assert.deepEqual(
      [`${KEY}/dump/Dump%00202`, `${KEY}/dump-at/2`].map((key) => {
        const card = at(key, ...cards);
        return ["text" in card ? card.text : "", at(`${key}/seams/seam/Form`, card).subject];
      }),
      [
        ["Dump 2", "seam:Dump%00202/Form"],
        ["Dump 2", "seam:at/2/Form"],
      ],
    );
    assert.deepEqual(
      seamEntries(placed).map(({ children = [], subject }) => [subject, children[0]?.key]),
      [
        ["seam:Dump%00202/Form", "about/seam/Dump%00202/Form/line"],
        ["seam:at/2/Form", "about/seam-at/2/Form/line"],
        ["seam:at/2/Port", "about/seam-at/2/Port/line"],
        ["seam:at/2/Key", "about/seam-at/2/Key/line"],
      ],
    );
    // Of two interfaces of a dump that one entry names, the entry's Badge carries the first.
    const [entry] = placed.weighed?.sections.api ?? [];
    assert.equal(entry && seamNamedBy(entry, placed), "seam:at/2/Port");
  });
});
