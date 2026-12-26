// Holds src/boards/org-work-board/read.js: an organization's data read into its model, what is left out of it, a
// repository's own data at its place, and every problem of data at fault, in the order of the document.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SCHEMAS, readOrgBoard } from "../../../../src/boards/org-work-board/read.js";
import { boardData, modelOf, orgData, repositoryData } from "./models.js";

/** @param {unknown} document */
function problemsOf(document) {
  const outcome = readOrgBoard(document);
  assert.ok(!outcome.success, "the document has no problem");
  return outcome.problems.map((problem) => {
    assert.ok("rule" in problem);
    return problem;
  });
}

/**
 * The problems of a document, each as "rule at 'place'".
 * @param {unknown} document
 * @returns {readonly string[]}
 */
const faultsOf = (document) => problemsOf(document).map(({ rule, at }) => `${rule} at '${at}'`);

/** @param {object} fields */
const faults = (fields) => faultsOf(orgData(fields));

/** @param {unknown} value @returns {boolean} */
const isDeepFrozen = (value) =>
  typeof value !== "object" || value === null || (Object.isFrozen(value) && Object.values(value).every(isDeepFrozen));

/** @param {number} levels  how many issues, each under the one before it */
const nested = (levels) => ({
  rows: Array.from({ length: levels }, (_, index) => ({
    issue: index + 1,
    ...(index === 0 ? {} : { parent: index }),
  })),
});

/** @returns {object} a document that holds every list and object the reader reads, each list with one entry */
const everyPlace = () =>
  orgData({
    repositories: [repositoryData("a", { source: {}, links: {}, boards: { 7: {} }, unlinked: [{ issue: 8 }] })],
    organizations: [{ owner: "p", repositories: [repositoryData("b", {}, "p")] }],
    notShown: [{ repository: "o/c" }],
  });

/**
 * The document of every place with one value set, or taken out for undefined.
 * @param {string} place  a JSON Pointer
 * @param {unknown} value
 * @returns {object}
 */
function withValue(place, value) {
  const document = everyPlace();
  const steps = place.split("/").slice(1);
  let holder = /** @type {Record<string, unknown>} */ (document);
  for (const step of steps.slice(0, -1)) {
    holder = /** @type {Record<string, unknown>} */ (holder[step]);
  }
  const last = steps.at(-1) ?? "";
  if (value === undefined) {
    delete holder[last];
  } else {
    holder[last] = value;
  }
  return document;
}

/**
 * The places of some fields of one object.
 * @param {string} holder  the object's place
 * @param {string} names  the fields' names, a space between each two
 * @returns {readonly string[]}
 */
const under = (holder, names) => names.split(" ").map((name) => `${holder}/${name}`);

const REPOSITORY = "/repositories/0";
const REQUIRED = [
  "/organization",
  ...under(REPOSITORY, "owner name"),
  `${REPOSITORY}/unlinked/0/issue`,
  "/organizations/0/owner",
  "/notShown/0/repository",
];
const TEXTS = [
  "/generated",
  ...under(REPOSITORY, "defaultBranch head"),
  ...under(`${REPOSITORY}/source`, "file view generated asOf"),
  ...under(`${REPOSITORY}/links`, "repoBoard readme"),
  ...under(`${REPOSITORY}/boards/7`, "path ref"),
  `${REPOSITORY}/unlinked/0/path`,
  "/organizations/0/parent",
  "/notShown/0/why",
];
const HOLDERS = [
  "/repositories",
  "/organizations",
  "/notShown",
  REPOSITORY,
  ...under(REPOSITORY, "source links boards unlinked"),
  `${REPOSITORY}/boards/7`,
  `${REPOSITORY}/unlinked/0`,
  "/organizations/0",
  "/organizations/0/repositories",
  "/notShown/0",
];

describe("src/boards/org-work-board/read.js", () => {
  it("reads the smallest board, under each schema name", () => {
    assert.deepEqual(SCHEMAS, ["org-work-board/1", "org-work-board/2"]);
    for (const schema of SCHEMAS) {
      const outcome = readOrgBoard({ schema, organization: "o" });
      assert.deepEqual(outcome.success && outcome.value, {
        organization: "o",
        live: false,
        repositories: [],
        organizations: [],
        notShown: [],
      });
    }
  });

  it("reads every field, frozen, the data left as it was", () => {
    const document = {
      schema: "org-work-board/2",
      organization: "o",
      generated: "2027-01-02",
      live: true,
      repositories: [
        {
          owner: "o",
          name: "a",
          defaultBranch: "main",
          head: "0a1b2c3d",
          source: { file: "docs/plans/board.json", view: "live", generated: "soon", asOf: "2027-01-01" },
          links: { repoBoard: "docs/dashboards/board.html", readme: "docs/plans/README.md" },
          boards: { 12: { path: "docs/plans/12-b/dashboard.html", ref: "main" }, 7: { ref: "feat/7" } },
          unlinked: [{ issue: 8, path: "docs/plans/8-c/dashboard.html" }],
          board: { schema: "work-board/1", repo: "o/a", rows: [{ issue: 1 }] },
        },
        { owner: "o", name: "b" },
      ],
      organizations: [{ owner: "p", parent: "o", repositories: [{ owner: "p", name: "c" }] }, { owner: "q" }],
      notShown: [{ repository: "o/d", why: "archived" }],
    };
    const before = structuredClone(document);
    const outcome = readOrgBoard(document);
    assert.ok(outcome.success);
    const { repositories, ...rest } = outcome.value;
    const [first, second] = repositories;
    const { board, ...entry } = first ?? {};
    // 20820 is the number of 2 Jan 2027, the day the string is written with.
    assert.deepEqual(rest, {
      organization: "o",
      generated: { written: "2027-01-02", day: 20820 },
      live: true,
      organizations: [
        {
          owner: "p",
          parent: "o",
          repositories: [{ owner: "p", name: "c", repo: "p/c", links: {}, boards: [], unlinked: [] }],
        },
        { owner: "q", repositories: [] },
      ],
      notShown: [{ repository: "o/d", why: "archived" }],
    });
    // 20819 is the number of 1 Jan 2027, the day asOf is written with.
    assert.deepEqual(entry, {
      owner: "o",
      name: "a",
      repo: "o/a",
      defaultBranch: "main",
      head: "0a1b2c3d",
      source: {
        file: "docs/plans/board.json",
        view: "live",
        generated: { written: "soon" },
        asOf: { written: "2027-01-01", day: 20819 },
      },
      links: { repoBoard: "docs/dashboards/board.html", readme: "docs/plans/README.md" },
      boards: [
        [7, { ref: "feat/7" }],
        [12, { path: "docs/plans/12-b/dashboard.html", ref: "main" }],
      ],
      unlinked: [{ issue: 8, path: "docs/plans/8-c/dashboard.html" }],
    });
    assert.deepEqual(second, { owner: "o", name: "b", repo: "o/b", links: {}, boards: [], unlinked: [] });
    assert.deepEqual([board?.model.repo, board?.model.rows.map(({ issue }) => issue)], ["o/a", [1]]);
    assert.deepEqual(board?.forest.nodes.map(({ identity }) => identity), ["#1"]);
    assert.ok(isDeepFrozen(outcome.value));
    assert.deepEqual(document, before);
  });

  it("refuses what is no org board data", () => {
    for (const document of [null, [], {}]) {
      assert.deepEqual(faultsOf(document), ["data-document at ''"]);
    }
    assert.deepEqual(faultsOf({ schema: "work-board/1" }), ["data-document at '/schema'"]);
  });

  it("requires what names an organization, a repository and an issue", () => {
    for (const place of REQUIRED) {
      const holder = place.slice(0, place.lastIndexOf("/"));
      for (const value of [undefined, null, " "]) {
        assert.deepEqual(faultsOf(withValue(place, value)), [`field-required at '${holder}'`], place);
      }
    }
  });

  it("requires a nameless entry's name alone, whatever its data and however many there are", () => {
    assert.deepEqual(faults({ repositories: [{ owner: "o", board: boardData("o/a") }] }), [
      "field-required at '/repositories/0'",
    ]);
    assert.deepEqual(faults({ repositories: [{ owner: "o" }, { owner: "o" }] }), [
      "field-required at '/repositories/0'",
      "field-required at '/repositories/1'",
    ]);
  });

  it("holds each field to its type and its form", () => {
    for (const place of [...REQUIRED.filter((one) => !one.endsWith("/issue")), ...TEXTS]) {
      assert.deepEqual(faultsOf(withValue(place, 5)), [`field-type at '${place}'`]);
    }
    for (const place of HOLDERS) {
      assert.deepEqual(faultsOf(withValue(place, "x")), [`field-type at '${place}'`]);
    }
    assert.deepEqual(faultsOf(withValue("/live", "yes")), ["field-type at '/live'"]);
    assert.deepEqual(faultsOf(withValue(`${REPOSITORY}/unlinked/0/issue`, "8")), [
      `field-type at '${REPOSITORY}/unlinked/0/issue'`,
    ]);
    for (const place of ["/organization", ...under(REPOSITORY, "owner name"), "/organizations/0/owner"]) {
      for (const name of ["a b", "a/b", "a#b"]) {
        assert.deepEqual(faultsOf(withValue(place, name)), [`field-form at '${place}'`], `${place} ${name}`);
      }
    }
    assert.deepEqual(faultsOf(withValue("/notShown/0/repository", "o")), ["field-form at '/notShown/0/repository'"]);
    assert.deepEqual(faultsOf(withValue(`${REPOSITORY}/unlinked/0/issue`, 0)), [
      `field-form at '${REPOSITORY}/unlinked/0/issue'`,
    ]);
    assert.deepEqual(modelOf({ generated: "one day" }).generated, { written: "one day" });
  });

  it("leaves out an optional field that is missing or null", () => {
    /** @param {object} document */
    const read = (document) => {
      const outcome = readOrgBoard(document);
      return outcome.success ? outcome.value : outcome.problems;
    };
    for (const place of [...TEXTS, "/live"]) {
      assert.deepEqual(read(withValue(place, null)), read(everyPlace()), place);
    }
    for (const place of [...under(REPOSITORY, "source links boards unlinked"), "/repositories", "/organizations"]) {
      assert.deepEqual(read(withValue(place, null)), read(withValue(place, undefined)), place);
      assert.ok(readOrgBoard(withValue(place, null)).success, place);
    }
  });

  it("reads past what the board never shows", () => {
    for (const value of ["x", 5, {}, [{ issue: "x" }]]) {
      const past = { $comment: value, url: value, siblings: value, ideas: value };
      const entry = {
        ...past,
        links: { workBoard: value },
        unlinked: [{ issue: 1, branch: value, why: value }],
      };
      const read = modelOf({
        ...past,
        repositories: [repositoryData("a", entry)],
        organizations: [{ owner: "p", url: value }],
        notShown: [{ repository: "o/b", url: value }],
      });
      const without = modelOf({
        repositories: [repositoryData("a", { unlinked: [{ issue: 1 }] })],
        organizations: [{ owner: "p" }],
        notShown: [{ repository: "o/b" }],
      });
      assert.deepEqual(read, without);
    }
  });

  it("takes a repository once, whatever its case", () => {
    const [problem, ...more] = problemsOf(orgData({ repositories: [repositoryData("a"), repositoryData("a")] }));
    assert.deepEqual([problem?.rule, problem?.at, more], ["entry-once", "/repositories/1/name", []]);
    assert.ok(problem?.message.startsWith("must stand once on the board. "), problem?.message);
    const elsewhere = {
      repositories: [repositoryData("a")],
      organizations: [{ owner: "p", repositories: [repositoryData("A", {}, "O")] }],
    };
    assert.deepEqual(faults(elsewhere), ["entry-once at '/organizations/0/repositories/0/name'"]);
  });

  it("takes an owner, an unlinked issue and a repository not shown once", () => {
    assert.deepEqual(faults({ organizations: [{ owner: "p" }, { owner: "P" }] }), [
      "entry-once at '/organizations/1/owner'",
    ]);
    assert.deepEqual(faults({ repositories: [repositoryData("a", { unlinked: [{ issue: 1 }, { issue: 1 }] })] }), [
      "entry-once at '/repositories/0/unlinked/1/issue'",
    ]);
    assert.deepEqual(faults({ notShown: [{ repository: "o/a" }, { repository: "o/A" }] }), [
      "entry-once at '/notShown/1/repository'",
    ]);
  });

  it("reads boards under issue numbers", () => {
    const page = { path: "docs/plans/7-a/dashboard.html", ref: "main" };
    const [repository] = modelOf({ repositories: [repositoryData("a", { boards: { 7: page } })] }).repositories;
    assert.deepEqual(repository?.boards, [[7, page]]);
    assert.deepEqual(faults({ repositories: [repositoryData("a", { boards: { 7: page, x: {} } })] }), [
      "field-form at '/repositories/0/boards/x'",
    ]);
  });

  it("reads a repository's data at its place", () => {
    /** @param {unknown} board */
    const faultsOfData = (board) => faults({ repositories: [repositoryData("a", { board })] });
    assert.deepEqual(faultsOfData(5), ["field-type at '/repositories/0/board'"]);
    assert.deepEqual(faultsOfData({ repo: "o/a", rows: 5 }), ["field-required at '/repositories/0/board'"]);
    assert.deepEqual(faultsOfData({ schema: "work-board/2", repo: "o/a", rows: [{ issue: "1" }] }), [
      "field-form at '/repositories/0/board/schema'",
    ]);
    const [problem] = problemsOf(orgData({ repositories: [repositoryData("a", { board: { repo: "o/a" } })] }));
    assert.equal(problem?.message, 'must hold the field "schema"');
  });

  it("holds a repository's data to its entry's repository", () => {
    for (const repo of ["o/b", "O/a"]) {
      const board = { schema: "work-board/1", repo };
      assert.deepEqual(faults({ repositories: [repositoryData("a", { board })] }), [
        "field-form at '/repositories/0/board/repo'",
      ]);
    }
  });

  it("gives the data's own faults at their places", () => {
    const board = { rows: [{ issue: "1" }] };
    assert.deepEqual(faults({ repositories: [repositoryData("a", { board: boardData("o/a", board) })] }), [
      "field-type at '/repositories/0/board/rows/0/issue'",
    ]);
    const organizations = [
      { owner: "p", repositories: [repositoryData("a", { board: boardData("p/a", board) }, "p")] },
    ];
    assert.deepEqual(faults({ organizations }), [
      "field-type at '/organizations/0/repositories/0/board/rows/0/issue'",
    ]);
  });

  it("refuses issues nested deeper than 32 levels", () => {
    /** @param {number} levels */
    const documentOf = (levels) => ({
      repositories: [repositoryData("a", { board: boardData("o/a", nested(levels)) })],
    });
    assert.equal(modelOf(documentOf(32)).repositories[0]?.board?.forest.nodes.length, 32);
    const [problem, ...more] = problemsOf(orgData(documentOf(33)));
    assert.deepEqual(problem, {
      rule: "tree-depth",
      at: "/repositories/0/board/rows",
      message: "must nest no deeper than 32 levels",
    });
    assert.deepEqual(more, []);
  });

  it("gives every problem in the document's order", () => {
    // The repeated repository is found only after every entry is read, and is still given at its own place in the
    // document, before the faults that stand after it.
    const repositories = [
      repositoryData("a"),
      repositoryData("a", { head: 5 }),
      repositoryData("b", { links: { readme: 5 } }),
    ];
    assert.deepEqual(faults({ generated: 5, repositories }), [
      "field-type at '/generated'",
      "entry-once at '/repositories/1/name'",
      "field-type at '/repositories/1/head'",
      "field-type at '/repositories/2/links/readme'",
    ]);
  });
});
