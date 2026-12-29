// Holds scripts/built-file.js on the package's own source: the file is made, compiles, gives the entry point's names
// and no others, and keeps the text of the page's script.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, it } from "node:test";
import { Script } from "node:vm";
import { builtFile } from "../../../scripts/built-file.js";
import * as entry from "../../../src/index.js";
import { pageScript } from "../../../src/preview/page-script.js";

const requireNode = createRequire(import.meta.url);
const PACKAGE = new URL("../../../", import.meta.url);
const text = builtFile((path) => readFileSync(new URL(path, PACKAGE), "utf8"));

describe("scripts/built-file.js, on the package's source", () => {
  it("makes a file that compiles and gives the entry point's names", () => {
    const script = new Script(`(function (module, exports, require) {${text}\n})`);
    /** @type {{ exports: object }} */
    const module = { exports: {} };
    // This require has no main, so the program does not run.
    const require = Object.assign((/** @type {string} */ name) => requireNode(name), { main: undefined });
    script.runInThisContext()(module, module.exports, require);
    assert.deepEqual(Object.keys(module.exports).toSorted(), Object.keys(entry).toSorted());
  });

  it("keeps the text of the page's script whole", () => {
    assert.ok(text.includes(String(pageScript)));
  });
});
