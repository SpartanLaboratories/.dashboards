// Holds src/boards/plan-board/read-impact.js: each field of the consequences of a change read into the model, or
// refused at its place; a count written as a number or as a list; and a flag that only true sets.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readCountOrList, readImpact } from "../../../../src/boards/plan-board/read-impact.js";
import { assertLeftOutAlike, assertRefused, faultsOf, messagesOf, modelOf, placed, planData } from "./models.js";

/** @typedef {import("../../../../src/boards/reading.js").Gathered} Gathered */

/** The consequences with every field the board reads, and those it reads past, each 5. */
const IMPACT = {
  basis: "as-built",
  summary: "s",
  none: "n",
  source: "plan.md",
  link: "plan.md#c",
  release: {
    bump: "feat",
    version: "1.1.0",
    note: "rn",
    unreleased: true,
    nothingPublished: true,
    rides: " 2.0 ",
    first: " 0.1.0\n",
  },
  downstream: [
    { who: "w", kind: "consumer", effect: "additive", system: "s", summary: "ds", link: "dl", compat: "notable" },
  ],
  adaptation: [{ who: "w", need: "optional", system: "s", summary: "as", link: "al", compat: "breaking" }],
  api: [
    {
      surface: "f()",
      change: "added",
      tier: "stable-core",
      extendTier: "closed",
      system: "s",
      summary: "ps",
      link: "pl",
      compat: "notable",
    },
  ],
  conversion: [{ what: "run it", link: "cl", compat: "notable" }],
  changes: [
    { what: "w", why: "y", when: "review 2", ref: "r", system: "s", entry: "api.0", unit: "a", none: true, link: 5 },
  ],
  units: [
    {
      unit: "a",
      basis: "as-built",
      summary: "us",
      release: { bump: "fix" },
      compat: "notable",
      source: "src",
      link: "ul",
      changes: [{ what: "w", source: 5 }],
    },
  ],
  dump: {
    computed: { base: "abc1234", merge: "def5678", from: 5 },
    dumps: [
      {
        path: "api/a.api",
        module: 5,
        changed: true,
        before: { lines: 10, classes: 2, members: 5 },
        after: { lines: 14, classes: 3, members: 7 },
        classes: { added: ["o.A"], removed: 1 },
        members: { added: ["a", "b"], removed: 0 },
        addedKinds: { interface: 1, "odd kind": 2 },
        seams: [
          {
            name: "o.A",
            kind: "interface",
            members: ["x"],
            implementations: [{ name: "o.B", nested: true, isNew: true }],
            takenBy: ["o.C.f"],
            returnedBy: ["o.C.g"],
          },
        ],
        moved: {
          in: [{ path: "api/b.api", classes: ["o.D"], members: 2 }],
          out: [{ path: "api/c.api", classes: 1, members: ["m"] }],
        },
      },
    ],
  },
};
const FIELDS = { impact: IMPACT };

/** What the reader makes of IMPACT, written out by hand. */
const READ = {
  reconciled: true,
  summary: "s",
  none: "n",
  source: "plan.md",
  link: "plan.md#c",
  release: {
    bump: "feat",
    version: "1.1.0",
    note: "rn",
    unreleased: true,
    nothingPublished: true,
    rides: "2.0",
    first: "0.1.0",
  },
  downstream: [
    { who: "w", kind: "consumer", effect: "additive", system: "s", summary: "ds", link: "dl", compat: "notable" },
  ],
  adaptation: [{ who: "w", need: "optional", system: "s", summary: "as", link: "al", compat: "breaking" }],
  api: [
    {
      surface: "f()",
      change: "added",
      tier: "stable-core",
      extendTier: "closed",
      system: "s",
      summary: "ps",
      link: "pl",
      compat: "notable",
    },
  ],
  conversion: [{ what: "run it", link: "cl", compat: "notable" }],
  changes: [{ what: "w", why: "y", when: "review 2", ref: "r", system: "s", entry: "api.0", unit: "a", none: true }],
  units: [
    {
      unit: "a",
      reconciled: true,
      summary: "us",
      release: { bump: "fix", unreleased: false, nothingPublished: false },
      compat: "notable",
      source: "src",
      link: "ul",
      changes: [{ what: "w", none: false }],
    },
  ],
  dump: {
    base: "abc1234",
    merge: "def5678",
    dumps: [
      {
        path: "api/a.api",
        changed: true,
        before: { lines: 10, classes: 2, members: 5 },
        after: { lines: 14, classes: 3, members: 7 },
        classes: { added: ["o.A"], removed: 1 },
        members: { added: 2, removed: 0 },
        addedKinds: [
          ["interface", 1],
          ["odd kind", 2],
        ],
        seams: [
          {
            name: "o.A",
            kind: "interface",
            members: 1,
            implementations: [{ name: "o.B", nested: true, isNew: true }],
            takenBy: ["o.C.f"],
            returnedBy: ["o.C.g"],
          },
        ],
        moved: {
          in: [{ path: "api/b.api", classes: 1, members: 2 }],
          out: [{ path: "api/c.api", classes: 1, members: 1 }],
        },
      },
    ],
  },
};

/** What the reader makes of consequences that hold nothing. */
const BARE = { reconciled: false, downstream: [], adaptation: [], api: [], conversion: [], changes: [], units: [] };
const NO_FIGURES = { lines: 0, classes: 0, members: 0 };

const DUMP = "impact.dump.dumps.0";
const SEAM = `${DUMP}.seams.0`;
/** A value of another JSON type than its field's, at each field the reader reads. */
const OF_ANOTHER_TYPE = {
  impact: 5,
  "impact.basis": 5,
  "impact.summary": 5,
  "impact.none": 5,
  "impact.source": 5,
  "impact.link": 5,
  "impact.release": 5,
  "impact.release.bump": 5,
  "impact.release.version": 5,
  "impact.release.note": 5,
  "impact.release.unreleased": "yes",
  "impact.release.nothingPublished": 1,
  "impact.release.rides": 5,
  "impact.release.first": 5,
  "impact.downstream": {},
  "impact.downstream.0": 5,
  "impact.downstream.0.who": 5,
  "impact.downstream.0.kind": 5,
  "impact.downstream.0.effect": 5,
  "impact.downstream.0.system": 5,
  "impact.downstream.0.summary": 5,
  "impact.downstream.0.link": 5,
  "impact.downstream.0.compat": 5,
  "impact.adaptation": {},
  "impact.adaptation.0": 5,
  "impact.adaptation.0.who": 5,
  "impact.adaptation.0.need": 5,
  "impact.adaptation.0.system": 5,
  "impact.adaptation.0.summary": 5,
  "impact.adaptation.0.link": 5,
  "impact.adaptation.0.compat": 5,
  "impact.api": {},
  "impact.api.0": 5,
  "impact.api.0.surface": 5,
  "impact.api.0.change": 5,
  "impact.api.0.tier": 5,
  "impact.api.0.extendTier": 5,
  "impact.api.0.system": 5,
  "impact.api.0.summary": 5,
  "impact.api.0.link": 5,
  "impact.api.0.compat": 5,
  "impact.conversion": {},
  "impact.conversion.0": 5,
  "impact.conversion.0.what": 5,
  "impact.conversion.0.link": 5,
  "impact.conversion.0.compat": 5,
  "impact.changes": {},
  "impact.changes.0": 5,
  "impact.changes.0.what": 5,
  "impact.changes.0.why": 5,
  "impact.changes.0.when": 5,
  "impact.changes.0.ref": 5,
  "impact.changes.0.system": 5,
  "impact.changes.0.entry": 5,
  "impact.changes.0.unit": 5,
  "impact.changes.0.none": "true",
  "impact.units": {},
  "impact.units.0": 5,
  "impact.units.0.unit": 5,
  "impact.units.0.basis": 5,
  "impact.units.0.summary": 5,
  "impact.units.0.release": 5,
  "impact.units.0.release.bump": 5,
  "impact.units.0.compat": 5,
  "impact.units.0.source": 5,
  "impact.units.0.link": 5,
  "impact.units.0.changes": {},
  "impact.units.0.changes.0.what": 5,
  "impact.dump": 5,
  "impact.dump.computed": 5,
  "impact.dump.computed.base": 5,
  "impact.dump.computed.merge": 5,
  "impact.dump.dumps": {},
  [DUMP]: 5,
  [`${DUMP}.path`]: 5,
  [`${DUMP}.changed`]: "yes",
  [`${DUMP}.before`]: 5,
  [`${DUMP}.before.lines`]: "1",
  [`${DUMP}.before.classes`]: "1",
  [`${DUMP}.before.members`]: "1",
  [`${DUMP}.after`]: 5,
  [`${DUMP}.after.lines`]: "1",
  [`${DUMP}.after.classes`]: "1",
  [`${DUMP}.after.members`]: "1",
  [`${DUMP}.classes`]: 5,
  [`${DUMP}.classes.added`]: 5,
  [`${DUMP}.classes.added.0`]: 5,
  [`${DUMP}.classes.removed`]: "1",
  [`${DUMP}.members`]: 5,
  [`${DUMP}.members.added`]: "2",
  [`${DUMP}.members.added.0`]: 5,
  [`${DUMP}.members.removed`]: {},
  [`${DUMP}.addedKinds`]: [],
  [`${DUMP}.addedKinds.interface`]: "1",
  [`${DUMP}.addedKinds.odd kind`]: "2",
  [`${DUMP}.seams`]: {},
  [SEAM]: 5,
  [`${SEAM}.name`]: 5,
  [`${SEAM}.kind`]: 5,
  [`${SEAM}.members`]: "1",
  [`${SEAM}.members.0`]: 5,
  [`${SEAM}.implementations`]: {},
  [`${SEAM}.implementations.0`]: 5,
  [`${SEAM}.implementations.0.name`]: 5,
  [`${SEAM}.implementations.0.nested`]: "yes",
  [`${SEAM}.implementations.0.isNew`]: 1,
  [`${SEAM}.takenBy`]: {},
  [`${SEAM}.takenBy.0`]: 5,
  [`${SEAM}.returnedBy`]: {},
  [`${SEAM}.returnedBy.0`]: 5,
  [`${DUMP}.moved`]: 5,
  [`${DUMP}.moved.in`]: {},
  [`${DUMP}.moved.in.0`]: 5,
  [`${DUMP}.moved.in.0.path`]: 5,
  [`${DUMP}.moved.in.0.classes`]: "1",
  [`${DUMP}.moved.in.0.classes.0`]: 5,
  [`${DUMP}.moved.in.0.members`]: "2",
  [`${DUMP}.moved.out`]: {},
  [`${DUMP}.moved.out.0`]: 5,
  [`${DUMP}.moved.out.0.path`]: 5,
  [`${DUMP}.moved.out.0.classes`]: "1",
  [`${DUMP}.moved.out.0.members`]: "1",
  [`${DUMP}.moved.out.0.members.0`]: 5,
};
/** The places of the counts, a number and not a list standing at each. */
const COUNTS = [
  `${DUMP}.before.lines`,
  `${DUMP}.before.classes`,
  `${DUMP}.before.members`,
  `${DUMP}.after.lines`,
  `${DUMP}.after.classes`,
  `${DUMP}.after.members`,
  `${DUMP}.classes.removed`,
  `${DUMP}.members.added`,
  `${DUMP}.members.removed`,
  `${DUMP}.addedKinds.interface`,
  `${DUMP}.addedKinds.odd kind`,
  `${SEAM}.members`,
  `${DUMP}.moved.in.0.classes`,
  `${DUMP}.moved.in.0.members`,
  `${DUMP}.moved.out.0.classes`,
  `${DUMP}.moved.out.0.members`,
];

/**
 * What a reader gives for a value at the root, and what it gathers, each as "rule at path".
 * @template T
 * @param {import("../../../../src/boards/reading.js").Reader<T>} reader
 * @param {unknown} value
 */
function reading(reader, value) {
  /** @type {Gathered[]} */
  const found = [];
  const read = reader(value, [], found);
  return { read, faults: found.map(({ rule, path }) => `${rule} at ${path.join(".")}`) };
}

/** @param {unknown} value */
function assertFrozen(value) {
  if (typeof value === "object" && value !== null) {
    assert.ok(Object.isFrozen(value), JSON.stringify(value));
    Object.values(value).forEach(assertFrozen);
  }
}

describe("src/boards/plan-board/read-impact.js", () => {
  it("reads each field of the consequences absent, empty, of another type, of another form or unknown", () => {
    const before = JSON.stringify(FIELDS);
    const { impact } = modelOf(FIELDS);
    assert.deepEqual(impact, READ);
    assertFrozen(impact);
    assert.equal(JSON.stringify(FIELDS), before);

    // Absent: the block, each list and each part of a dump.
    assert.equal(modelOf({}).impact, undefined);
    assert.deepEqual(modelOf({ impact: {} }).impact, BARE);
    assert.deepEqual(modelOf({ impact: { release: {} } }).impact?.release, {
      unreleased: false,
      nothingPublished: false,
    });
    assert.deepEqual(modelOf({ impact: { basis: "plan" } }).impact, BARE);
    assert.deepEqual(modelOf({ impact: { units: [{}] } }).impact?.units, [{ reconciled: false, changes: [] }]);
    assert.deepEqual(modelOf({ impact: { changes: [{}] } }).impact?.changes, [{ none: false }]);
    assert.deepEqual(modelOf({ impact: { downstream: [{}], api: [{}] } }).impact, {
      ...BARE,
      downstream: [{}],
      api: [{}],
    });
    assert.equal(modelOf({ impact: { dump: {} } }).impact?.dump, undefined);
    assert.equal(modelOf({ impact: { dump: { computed: { base: "a", merge: "b" } } } }).impact?.dump, undefined);
    assert.deepEqual(modelOf({ impact: { dump: { dumps: [] } } }).impact?.dump, { dumps: [] });
    assert.deepEqual(modelOf({ impact: { dump: { dumps: [{}] } } }).impact?.dump?.dumps, [
      {
        changed: false,
        before: NO_FIGURES,
        after: NO_FIGURES,
        classes: { added: [], removed: 0 },
        members: { added: 0, removed: 0 },
        addedKinds: [],
        seams: [],
        moved: { in: [], out: [] },
      },
    ]);
    const seams = [{ kind: "interface" }, { name: "o.A", implementations: [{ nested: true }, { name: "o.B" }] }];
    assert.deepEqual(modelOf({ impact: { dump: { dumps: [{ seams, moved: { in: [{}] } }] } } }).impact?.dump?.dumps, [
      {
        changed: false,
        before: NO_FIGURES,
        after: NO_FIGURES,
        classes: { added: [], removed: 0 },
        members: { added: 0, removed: 0 },
        addedKinds: [],
        seams: [
          {
            name: "o.A",
            members: 0,
            implementations: [{ name: "o.B", nested: false, isNew: false }],
            takenBy: [],
            returnedBy: [],
          },
        ],
        moved: { in: [{ classes: 0, members: 0 }], out: [] },
      },
    ]);

    // Empty: null, an empty string and white space alone read as the field left out.
    assertLeftOutAlike(FIELDS, Object.keys(OF_ANOTHER_TYPE));

    // Of another type, and of another form.
    assertRefused(FIELDS, "field-type", OF_ANOTHER_TYPE);
    assertRefused(FIELDS, "field-form", Object.fromEntries(COUNTS.map((place) => [place, -1])));
    assertRefused(FIELDS, "field-form", Object.fromEntries(COUNTS.map((place) => [place, 1.5])));
    assert.deepEqual(faultsOf(planData({ impact: { summary: 5, units: [{ release: { first: [] } }], dump: [] } })), [
      "field-type at '/impact/summary'",
      "field-type at '/impact/units/0/release/first'",
      "field-type at '/impact/dump'",
    ]);

    // Unknown: a name no table knows is kept as it is written, and refuses nothing.
    const odd = {
      basis: "odd",
      release: { bump: "odd" },
      downstream: [{ kind: "odd", effect: "odd", system: "odd", compat: "odd" }],
      adaptation: [{ need: "odd" }],
      api: [{ change: "odd", tier: "odd", extendTier: "odd" }],
      changes: [{ entry: "odd.9", unit: "odd" }],
      units: [{ unit: "odd", basis: "odd" }],
      dump: { dumps: [{ addedKinds: { "a b/c#d": 1 }, seams: [{ name: "n", kind: "odd" }] }] },
    };
    const read = modelOf({ impact: odd }).impact;
    assert.equal(read?.reconciled, false);
    assert.equal(read?.release?.bump, "odd");
    assert.deepEqual(read?.downstream, odd.downstream);
    assert.deepEqual(read?.adaptation, odd.adaptation);
    assert.deepEqual(read?.api, odd.api);
    assert.deepEqual(read?.changes, [{ entry: "odd.9", unit: "odd", none: false }]);
    assert.deepEqual(read?.units, [{ unit: "odd", reconciled: false, changes: [] }]);
    assert.deepEqual(read?.dump?.dumps[0]?.addedKinds, [["a b/c#d", 1]]);
    assert.equal(read?.dump?.dumps[0]?.seams[0]?.kind, "odd");
    assert.deepEqual(reading(readImpact, IMPACT), { read: READ, faults: [] });
  });

  it("counts a number and a list alike, and keeps a 0", () => {
    assert.deepEqual(reading(readCountOrList, 3), { read: 3, faults: [] });
    assert.deepEqual(reading(readCountOrList, ["a", "b", "c"]), { read: 3, faults: [] });
    assert.deepEqual(reading(readCountOrList, 0), { read: 0, faults: [] });
    assert.deepEqual(reading(readCountOrList, []), { read: 0, faults: [] });
    assert.deepEqual(reading(readCountOrList, ["a", " ", null, "", "b"]), { read: 2, faults: [] });
    assert.deepEqual(reading(readCountOrList, "3"), { read: undefined, faults: ["field-type at "] });
    assert.deepEqual(reading(readCountOrList, {}), { read: undefined, faults: ["field-type at "] });
    assert.deepEqual(reading(readCountOrList, true), { read: undefined, faults: ["field-type at "] });
    assert.deepEqual(messagesOf(planData({ impact: { dump: { dumps: [{ classes: { removed: "3" } }] } } })), [
      'must be a number or a list. Received type string ("3")',
    ]);
    assert.deepEqual(reading(readCountOrList, -1), { read: undefined, faults: ["field-form at "] });
    assert.deepEqual(reading(readCountOrList, ["a", 5, "b"]), { read: 2, faults: ["field-type at 1"] });
    for (const absent of [undefined, null, "", " "]) {
      assert.deepEqual(reading(readCountOrList, absent), { read: undefined, faults: [] });
    }
    const zero = placed(placed(FIELDS, `${DUMP}.classes.removed`, 0), `${SEAM}.members`, []);
    const [dump] = modelOf(zero).impact?.dump?.dumps ?? [];
    assert.equal(dump?.classes.removed, 0);
    assert.equal(dump?.seams[0]?.members, 0);
  });

  it("reads only true as a flag", () => {
    /** @param {unknown} flag */
    const flags = (flag) => {
      const dumps = [{ changed: flag, seams: [{ name: "n", implementations: [{ name: "i", nested: flag }] }] }];
      const release = { unreleased: flag, nothingPublished: flag };
      const read = modelOf({ impact: { release, changes: [{ none: flag }], dump: { dumps } } }).impact;
      const [dump] = read?.dump?.dumps ?? [];
      return [
        read?.release?.unreleased,
        read?.release?.nothingPublished,
        read?.changes[0]?.none,
        dump?.changed,
        dump?.seams[0]?.implementations[0]?.nested,
        dump?.seams[0]?.implementations[0]?.isNew,
      ];
    };
    assert.deepEqual(flags(true), [true, true, true, true, true, false]);
    assert.deepEqual(flags(false), [false, false, false, false, false, false]);
    assert.deepEqual(flags(undefined), [false, false, false, false, false, false]);
    assert.deepEqual(flags(null), [false, false, false, false, false, false]);
    assert.deepEqual(faultsOf(planData({ impact: { release: { unreleased: "yes" }, changes: [{ none: "true" }] } })), [
      "field-type at '/impact/release/unreleased'",
      "field-type at '/impact/changes/0/none'",
    ]);
  });
});
