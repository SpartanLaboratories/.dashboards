// Holds the package's copies of the patterns of board-elements/1, src/elements/patterns.js, to the schema: each source
// is the schema's pattern string, the most characters of a data document's key is the schema's maxLength, and each
// source compiles with the u flag, as a JSON Schema validator compiles it; and where the engine cannot test a value,
// the validation of every valid document still gives a list, of pattern problems.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DOCUMENT_KEY_MAX_LENGTH, PATTERN_SOURCES, PATTERNS } from "../../../src/elements/patterns.js";
import { validate } from "../../../src/elements/validate.js";
import { readContractJson, readRecord, readSchema } from "../contract/support.js";

const schema = readSchema("board-elements");

/**
 * The schema's pattern for each name of patterns.js.
 * @type {Readonly<Record<keyof typeof PATTERN_SOURCES, unknown>>}
 */
const SCHEMA_PATTERNS = {
  elementKey: schema.$defs?.elementKey?.pattern,
  selectionKey: schema.$defs?.selectionKey?.pattern,
  documentKey: schema.$defs?.documentKey?.pattern,
  stamp: schema.$defs?.stamp?.pattern,
  href: schema.$defs?.["action-openLink"]?.properties?.href?.pattern,
  path: schema.$defs?.["action-openFile"]?.properties?.path?.pattern,
};

describe("src/elements/patterns.js", () => {
  it("holds each pattern of board-elements/1 as the schema writes it", () => {
    assert.deepEqual(
      Object.keys(PATTERN_SOURCES),
      Object.keys(SCHEMA_PATTERNS),
      "the package holds the six patterns of the schema",
    );
    for (const [name, source] of Object.entries(PATTERN_SOURCES)) {
      assert.equal(
        source,
        SCHEMA_PATTERNS[/** @type {keyof typeof PATTERN_SOURCES} */ (name)],
        `the package's ${name} is the schema's pattern`,
      );
    }
  });

  it("holds the most characters of a data document's key as the schema's maxLength", () => {
    assert.equal(DOCUMENT_KEY_MAX_LENGTH, schema.$defs?.documentKey?.maxLength);
  });

  it("compiles each pattern with the u flag and without the g flag", () => {
    for (const [name, expression] of Object.entries(PATTERNS)) {
      assert.equal(expression.flags, "u", `${name} is compiled with the u flag alone`);
      assert.equal(
        expression.source,
        new RegExp(PATTERN_SOURCES[/** @type {keyof typeof PATTERN_SOURCES} */ (name)], "u").source,
        `${name} is compiled from its source`,
      );
    }
  });

  it("gives each valid document's values as pattern problems where the engine cannot test them", (t) => {
    const documents = readRecord("board-elements", "valid").entries.map((entry) =>
      readContractJson(`fixtures/board-elements/valid/${entry.file}`),
    );
    const mocks = Object.values(PATTERNS).map((pattern) =>
      t.mock.method(pattern, "test", () => {
        throw new RangeError("Maximum call stack size exceeded");
      }),
    );
    /** @type {string[]} */
    const keywords = [];
    try {
      for (const document of documents) {
        for (const problem of validate(document)) {
          keywords.push(problem.keyword ?? problem.rule ?? "");
        }
      }
    } finally {
      mocks.forEach((each) => each.mock.restore());
    }
    assert.ok(keywords.includes("pattern"));
    assert.deepEqual(
      keywords.filter((keyword) => keyword !== "pattern" && keyword !== "discriminator"),
      [],
    );
  });
});
