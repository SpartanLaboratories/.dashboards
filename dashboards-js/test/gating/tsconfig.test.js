// Guards the settings of tsconfig.json that keep the type check whole: every setting in the file itself, in one
// compilerOptions object, every .js file of src/, bin/, scripts/ and test/, and none beside them, read and checked,
// strictly, with each of its checks on, nothing emitted and the Node type definitions loaded. It holds those settings
// by name and no other. It reads the file as it is in the tree, so it runs with nothing installed.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

/**
 * The parts of tsconfig.json the cases read.
 * @typedef {object} TsConfig
 * @property {string | readonly string[]} [extends]
 * @property {Readonly<Record<string, unknown>>} [compilerOptions]
 * @property {readonly string[]} [include]
 * @property {readonly string[]} [exclude]
 */

// JSON.parse reads the file, so the file stays plain JSON, with no comment and no trailing comma, though the compiler
// accepts both: either one fails this file as it loads, with a SyntaxError, before any case runs. The count of the
// key compilerOptions below relies on it.
const text = readFileSync(new URL("../../tsconfig.json", import.meta.url), "utf8");
/** @type {TsConfig} */
const config = JSON.parse(text);
const options = config.compilerOptions ?? {};

describe("tsconfig.json", () => {
  it("holds every setting itself", () => {
    /** @type {string[]} */
    const faults = [];
    if (Object.hasOwn(config, "extends")) {
      faults.push("an extends field, which brings in the settings of another file");
    }
    // The compiler merges two compilerOptions objects, and JSON.parse keeps only the last, so the file names the key
    // once, however its name is spelt. Accepts each string of the file, escapes included, and refuses to end one at a
    // quote that a backslash escapes; writes each again as JSON.stringify spells it, so that a name with an escape,
    // such as compiler\u004fptions, reads as the compiler reads it.
    //language=RegExp
    const respelt = text.replace(/"(?:[^"\\]|\\.)*"/g, (quoted) => JSON.stringify(JSON.parse(quoted)));
    // Accepts the name compilerOptions in quotes and followed by a colon, a key at any depth. Refuses it as a value,
    // which no colon follows, and inside another string, where its quotes are escaped.
    //language=RegExp
    const times = respelt.match(/"compilerOptions"\s*:/g)?.length ?? 0;
    if (times !== 1) {
      faults.push(`the key compilerOptions ${times} times`);
    }
    assert.deepEqual(
      faults,
      [],
      "every setting of the type check is in tsconfig.json itself, in one compilerOptions object, where its gating " +
        `test reads it, and tsconfig.json has: ${faults.join("; ")}`,
    );
  });

  it("checks the JavaScript of src/, bin/, scripts/ and test/", () => {
    /** @type {string[]} */
    const faults = [];
    for (const option of ["allowJs", "checkJs"]) {
      if (options[option] !== true) {
        faults.push(`${option} is not true`);
      }
    }
    const globs = new Set(["src/**/*.js", "bin/**/*.js", "scripts/**/*.js", "test/**/*.js"]);
    for (const glob of globs.symmetricDifference(new Set(config.include))) {
      faults.push(`include ${globs.has(glob) ? "lacks" : "also holds"} ${glob}`);
    }
    if (Object.hasOwn(config, "exclude")) {
      faults.push("there is an exclude field");
    }
    assert.deepEqual(
      faults,
      [],
      "the type check reads and checks every .js file of src/, bin/, scripts/ and test/, by those four globs alone, " +
        `and tsconfig.json has: ${faults.join("; ")}`,
    );
  });

  it("checks strictly and turns none of its checks off", () => {
    /** @type {string[]} */
    const faults = [];
    // strict and the seven checks the file sets beside it are true, so that a line left out fails as a false does.
    const turnedOn = [
      "strict",
      "noUncheckedIndexedAccess",
      "exactOptionalPropertyTypes",
      "noImplicitOverride",
      "noImplicitReturns",
      "noFallthroughCasesInSwitch",
      "noUnusedLocals",
      "noUnusedParameters",
    ];
    for (const option of turnedOn) {
      if (options[option] !== true) {
        faults.push(`${option} is not true`);
      }
    }
    // The eight checks strict turns on, and the two others TypeScript 7.1.2 has on by default that a file can turn
    // off, are on unless set to false. alwaysStrict is on by default too, and 7.1.2 refuses it set to false, so it is
    // not listed.
    const onUnlessFalse = [
      "noImplicitAny",
      "noImplicitThis",
      "strictBindCallApply",
      "strictBuiltinIteratorReturn",
      "strictFunctionTypes",
      "strictNullChecks",
      "strictPropertyInitialization",
      "useUnknownInCatchVariables",
      "forceConsistentCasingInFileNames",
      "noUncheckedSideEffectImports",
    ];
    for (const option of onUnlessFalse) {
      if (options[option] === false) {
        faults.push(`${option} is false`);
      }
    }
    if (options["noCheck"] === true) {
      faults.push("noCheck is true");
    }
    assert.deepEqual(
      faults,
      [],
      `the type check is strict and turns none of its checks off, and tsconfig.json has: ${faults.join("; ")}`,
    );
  });

  it("emits nothing", () => {
    assert.equal(
      options["noEmit"],
      true,
      "the type check emits nothing: the built file is made from the source by scripts/build.js, and noEmit is true",
    );
  });

  it("loads the Node type definitions", () => {
    const types = options["types"];
    assert.deepEqual(
      types,
      ["node"],
      "the check loads @types/node, which describes node:test and node:assert/strict: types is [\"node\"], " +
        `and tsconfig.json has: ${JSON.stringify(types)}`,
    );
  });
});
