// Guards the package's lock file against a lost compiler package. It reads the file as it is in the tree, so it runs
// with nothing installed.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

/**
 * An entry of the packages of package-lock.json.
 * @typedef {object} LockEntry
 * @property {string} [version]
 * @property {Readonly<Record<string, string>>} [optionalDependencies]
 */

/**
 * The part of package-lock.json the case reads.
 * @typedef {object} LockFile
 * @property {Readonly<Record<string, LockEntry>>} packages
 */

describe("package-lock.json", () => {
  it("lists the TypeScript compiler of every system", () => {
    /** @type {LockFile} */
    const lock = JSON.parse(readFileSync(new URL("../../package-lock.json", import.meta.url), "utf8"));
    const remedy =
      "regenerate package-lock.json from a tree with no node_modules and with optional dependencies included " +
      "(CONTRIBUTING.md, the lock file)";
    const typescript = lock.packages["node_modules/typescript"];
    assert.ok(typescript !== undefined, `package-lock.json has no entry node_modules/typescript: ${remedy}`);
    const compilers = Object.entries(typescript.optionalDependencies ?? {});
    assert.ok(compilers.length > 0, `typescript lists no compiler package in package-lock.json: ${remedy}`);
    // typescript's entry names each compiler package under optionalDependencies at one exact version, not a range,
    // so the entry of that name must carry that very version; a missing entry reads as undefined and fails as a
    // different version does.
    const missing = compilers
      .filter(([name, version]) => lock.packages[`node_modules/${name}`]?.version !== version)
      .map(([name, version]) => `${name}@${version}`);
    assert.deepEqual(
      missing,
      [],
      `package-lock.json lacks compiler packages that typescript names (${missing.join(", ")}): ${remedy}`,
    );
  });
});
