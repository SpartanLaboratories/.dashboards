// Holds the contract's kinds to SpartanUI's vocabulary, its docs/nomenclature/ui.md, as the pinned copy,
// contract/vocabulary/ui.md, holds it: the copy is verbatim, every kind of the contract is a term of it, and every
// term of it is a kind. A SpartanUI checkout beside this repository's is read by the integration set's test of the
// same folder.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  elementsOf,
  kindsOf,
  listJson,
  majorOf,
  readContractBytes,
  readContractJson,
  readSchema,
  sha256,
  termsOf,
} from "./support.js";

const COPY = "vocabulary/ui.md";

const schema = readSchema("board-elements");
const elementKinds = kindsOf(schema, "element");
const markKinds = kindsOf(schema, "mark");
const major = majorOf(schema);

describe("contract/vocabulary/", () => {
  it("the pinned copy of ui.md is verbatim", () => {
    const source = readContractJson("vocabulary/source.json");
    assert.ok(
      typeof source === "object" && source !== null && !Array.isArray(source),
      "contract/vocabulary/source.json holds an object",
    );
    const { repository, path, commit, sha256: recorded } = /** @type {Record<string, unknown>} */ (source);
    assert.equal(
      repository,
      "SpartanLaboratories/SpartanUI",
      "contract/vocabulary/source.json names the repository the copy was taken from",
    );
    assert.equal(
      path,
      "docs/nomenclature/ui.md",
      "contract/vocabulary/source.json names the file's path in that repository",
    );
    assert.ok(
      typeof commit === "string" && /^[0-9a-f]{40}$/.test(commit),
      `contract/vocabulary/source.json names the commit the copy was taken at, 40 hexadecimal digits, and has: ` +
        String(commit),
    );
    assert.ok(
      typeof recorded === "string" && /^[0-9a-f]{64}$/.test(recorded),
      `contract/vocabulary/source.json records the copy's SHA-256, 64 hexadecimal digits, and has: ` +
        String(recorded),
    );
    assert.equal(
      sha256(readContractBytes(COPY)),
      recorded,
      `contract/${COPY} is SpartanUI's file byte for byte: its SHA-256 is the one source.json records`,
    );
  });

  it("every kind of the contract is a term of the pinned copy", () => {
    const terms = termsOf(readContractBytes(COPY).toString("utf8"));
    /** @type {Set<string>} */
    const kinds = new Set([...elementKinds, ...markKinds]);
    // The kinds the valid documents use, elements and marks, beside those the schema names.
    for (const file of listJson("fixtures/board-elements/valid")) {
      for (const { element } of elementsOf(readContractJson(`fixtures/board-elements/valid/${file}`), major)) {
        if (typeof element.kind === "string") {
          kinds.add(element.kind);
        }
        for (const mark of Array.isArray(element.marks) ? element.marks : []) {
          if (typeof mark === "object" && mark !== null && "kind" in mark && typeof mark.kind === "string") {
            kinds.add(mark.kind);
          }
        }
      }
    }
    const unknown = [...kinds].filter((kind) => !terms.includes(kind));
    assert.deepEqual(
      unknown,
      [],
      `a kind of the contract is a term of SpartanUI's vocabulary, and the pinned copy, contract/${COPY}, holds no ` +
        `term: ${unknown.join(", ")}`,
    );
  });

  it("every term of the pinned copy is a kind of the contract", () => {
    const terms = termsOf(readContractBytes(COPY).toString("utf8"));
    assert.ok(terms.length > 0, `contract/${COPY} holds no term`);
    const missing = terms.filter((term) => !elementKinds.includes(term) && !markKinds.includes(term));
    assert.deepEqual(
      missing,
      [],
      `every term of contract/${COPY} is a kind of element or of mark of board-elements/1, and none is: ` +
        missing.join(", "),
    );
  });
});
