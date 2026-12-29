// Holds scripts/built-file.js to give the same text for the same source, with nothing in it of the machine that makes
// it: no path and, in the head it writes itself, no date.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { builtFile } from "../../../scripts/built-file.js";

const PACKAGE = new URL("../../../", import.meta.url);
const made = () => builtFile((path) => readFileSync(new URL(path, PACKAGE), "utf8"));

describe("scripts/built-file.js", () => {
  it("gives the same text for the same source", () => {
    assert.ok(made() === made());
  });

  it("holds no path of the machine, and no date in its head", () => {
    const text = made();
    const folder = fileURLToPath(PACKAGE);
    for (const path of [folder, folder.replaceAll("\\", "/"), folder.replaceAll("/", "\\"), PACKAGE.href]) {
      assert.ok(!text.includes(path), path);
    }
    // The source's own comments hold dates, so the head alone is held to this.
    const end = text.indexOf("const $modules");
    assert.ok(end > 0);
    //language=RegExp
    assert.doesNotMatch(text.slice(0, end), /\d{4}/u);
  });
});
