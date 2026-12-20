// Holds the contract's kinds to SpartanUI's vocabulary as a SpartanUI checkout beside this repository's holds it: the
// folder SpartanUI in this repository's parent folder, or the folder the variable SPARTAN_CHECKOUT_SPARTANUI names.
// Where the variable is not set and no checkout stands beside this one, as in continuous integration, the case is
// skipped; the gating set holds the pinned copy. A folder the variable names that holds no ui.md fails the case.
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { describe, it } from "node:test";
import { pathToFileURL } from "node:url";
import { kindsOf, readSchema, termsOf } from "../../gating/contract/support.js";

const place = process.env["SPARTAN_CHECKOUT_SPARTANUI"];
const named = place !== undefined && place !== "";
const checkout = named ? pathToFileURL(`${place}/`) : new URL("../../../../../SpartanUI/", import.meta.url);
const sibling = new URL("docs/nomenclature/ui.md", checkout);
const present = statSync(sibling, { throwIfNoEntry: false })?.isFile() === true;

const schema = readSchema("board-elements");

describe("contract/vocabulary/, against a SpartanUI checkout", () => {
  it(
    "every kind of the contract is a term of the SpartanUI checkout's ui.md",
    { skip: present || named ? false : `no SpartanUI checkout holds ${sibling.href}` },
    () => {
      assert.ok(present, `SPARTAN_CHECKOUT_SPARTANUI names ${checkout.href}, and no file stands at ${sibling.href}`);
      const terms = termsOf(readFileSync(sibling, "utf8"));
      const kinds = [...kindsOf(schema, "element"), ...kindsOf(schema, "mark")];
      const unknown = kinds.filter((kind) => !terms.includes(kind));
      assert.deepEqual(unknown, [], `${sibling.href} holds no term: ${unknown.join(", ")}`);
    },
  );
});
