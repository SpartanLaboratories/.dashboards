// Guards the package's lock file against a lost compiler package and against a version that is not the manifest's. It
// reads the files as they are in the tree, so it runs with nothing installed.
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
 * The part of package-lock.json the cases read.
 * @typedef {object} LockFile
 * @property {string} [version]
 * @property {Readonly<Record<string, LockEntry>>} packages
 */

/** @type {LockFile} */
const lock = JSON.parse(readFileSync(new URL("../../package-lock.json", import.meta.url), "utf8"));

describe("package-lock.json", () => {
  it("carries the manifest's version in both its places", () => {
    /** @type {{ version?: string }} */
    const manifest = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
    // The entry under the empty key is the package itself; every other key is a path under node_modules.
    assert.deepEqual(
      [lock.version, lock.packages[""]?.version],
      [manifest.version, manifest.version],
      "package-lock.json repeats the package's version in two places, and npm ci says nothing where they differ from " +
        "package.json: set all three with npm version <version> --no-git-tag-version (CONTRIBUTING.md, Versioning)",
    );
  });

  it("lists the TypeScript compiler of every system", () => {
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
