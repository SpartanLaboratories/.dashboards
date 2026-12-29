// Guards the package's manifest against what the design states for module 1, its one entry point, the name of its
// program, the layout of test/ (the six sets' folders, no other folder, and no test file directly in test/), each set's
// script, the script that runs all six, the type check's script and the build's. It reads the files as they are in the
// tree, so it runs with nothing installed.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";

/**
 * The fields of package.json the cases read.
 * @typedef {object} Manifest
 * @property {string} [name]
 * @property {string} [version]
 * @property {string} [type]
 * @property {unknown} [exports]
 * @property {Readonly<Record<string, string>>} [bin]
 * @property {boolean} [private]
 * @property {Readonly<Record<string, string>>} [engines]
 * @property {Readonly<Record<string, string>>} [scripts]
 * @property {Readonly<Record<string, string>>} [devDependencies]
 */

/** @type {Manifest} */
const manifest = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));

describe("package.json", () => {
  it("is named @spartanlaboratories/dashboards", () => {
    assert.equal(
      manifest.name,
      "@spartanlaboratories/dashboards",
      "module 1 is named @spartanlaboratories/dashboards, the repository's name with its dot left out",
    );
  });

  it("is an ES module package", () => {
    assert.equal(manifest.type, "module", 'module 1 is plain JavaScript in ES modules: "type" is "module"');
  });

  it("is private", () => {
    assert.equal(manifest.private, true, 'nothing of module 1 goes to npm: "private" is true');
  });

  it("exports the entry point and no deep path", () => {
    assert.deepEqual(
      manifest.exports,
      { ".": "./src/index.js" },
      'the package\'s one entry point is src/index.js, and no other file is reachable: exports is { ".": ' +
        `"./src/index.js" }, and package.json has: ${JSON.stringify(manifest.exports)}`,
    );
  });

  it("names the program dashboards", () => {
    assert.deepEqual(
      manifest.bin,
      { dashboards: "bin/dashboards.js" },
      'an install of the package gives the command dashboards, and no other: bin is { "dashboards": ' +
        `"bin/dashboards.js" }, and package.json has: ${JSON.stringify(manifest.bin)}`,
    );
    const program = readFileSync(new URL("../../bin/dashboards.js", import.meta.url), "utf8");
    assert.ok(
      program.startsWith("#!/usr/bin/env node\n"),
      "a file that bin names begins with #!/usr/bin/env node, or it is started without Node",
    );
  });

  it("has the Node floor", () => {
    assert.equal(
      manifest.engines?.node,
      ">=22.12.0",
      "the floor is Node 22.12.0, from which require() loads an ES module: engines.node is >=22.12.0",
    );
  });

  it("has no dependency at run time", () => {
    // npm reads bundledDependencies as another spelling of bundleDependencies, so the case refuses both.
    const fields = [
      "dependencies",
      "optionalDependencies",
      "peerDependencies",
      "bundleDependencies",
      "bundledDependencies",
    ];
    const present = fields.filter((field) => Object.hasOwn(manifest, field));
    assert.deepEqual(
      present,
      [],
      `module 1 has no dependency at run time, and package.json has: ${present.join(", ")}`,
    );
  });

  it("has a version of the line's form", () => {
    const version = manifest.version;
    assert.ok(version !== undefined, "package.json has no version");
    // Accepts three numbers with no leading zero, alone or followed by -SNAPSHOT: 0.1.0-SNAPSHOT, 0.1.0, 1.12.3.
    // Refuses everything else, a trailing letter among it: 0.1.0a, 0.1.0-a, 0.1, 01.0.0, v0.1.0.
    //language=RegExp
    const lineForm = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-SNAPSHOT)?$/;
    assert.match(
      version,
      lineForm,
      "a version is X.Y.Z-SNAPSHOT before the first release and X.Y.Z after, with no trailing letter, " +
        `which npm would order below the plain version, and package.json has: ${version}`,
    );
  });

  it("runs every test set, each through its own script", () => {
    const sets = ["gating", "component", "integration", "deterministic", "e2e", "nonfunctional"];
    /** @type {string[]} */
    const faults = [];
    const entries = readdirSync(new URL("../", import.meta.url), { withFileTypes: true });
    const folders = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
    for (const set of sets) {
      if (!folders.includes(set)) {
        faults.push(`test/${set}/ is missing`);
      }
    }
    for (const folder of folders) {
      if (!sets.includes(folder)) {
        faults.push(`test/${folder}/ is not a test set`);
      }
    }
    for (const entry of entries) {
      if (!entry.isDirectory() && entry.name.endsWith(".test.js")) {
        faults.push(`test/${entry.name} is in no test set`);
      }
    }
    // Each glob is in double quotes so that it reaches Node whole and Node expands its ** itself, through sh on
    // Linux and through cmd.exe on Windows, the shells npm runs a script in. Unquoted, sh would expand a glob that
    // matches a file by itself, reading ** as *.
    for (const set of sets) {
      const expected = `node --test "test/${set}/**/*.test.js"`;
      const script = manifest.scripts?.[`test:${set}`];
      if (script !== expected) {
        faults.push(`the script test:${set} is ${script === undefined ? "missing" : script}, not ${expected}`);
      }
    }
    const expectedTest = ["node --test", ...sets.map((set) => `"test/${set}/**/*.test.js"`)].join(" ");
    const test = manifest.scripts?.["test"];
    if (test !== expectedTest) {
      faults.push(`the script test is ${test === undefined ? "missing" : test}, not ${expectedTest}`);
    }
    assert.deepEqual(
      faults,
      [],
      "each of the six test sets has its folder under test/ and its own script, test:<set>, and npm test runs all " +
        `six, and the tree has: ${faults.join("; ")}`,
    );
  });

  it("pins each development dependency exactly", () => {
    // Accepts one release: three numbers, alone or with a pre-release after a hyphen, such as 7.1.2 or 7.2.0-rc.1.
    // Refuses a range (^7.1.2, ~7.1, >=7, 7.x, *), a tag (latest), a path and an address.
    //language=RegExp
    const oneRelease = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;
    const unpinned = Object.entries(manifest.devDependencies ?? {})
      .filter(([, version]) => !oneRelease.test(version))
      .map(([name, version]) => `${name}@${version}`);
    assert.deepEqual(
      unpinned,
      [],
      "a development dependency is pinned to one release, so that a new release cannot change a check that passed, " +
        `and package.json has: ${unpinned.join(", ")}`,
    );
  });

  it("runs the type check as tsconfig.json sets it", () => {
    const typecheck = manifest.scripts?.["typecheck"];
    assert.equal(
      typecheck,
      "tsc -p .",
      "the type check runs as tsconfig.json sets it, with no option on its command line: the script typecheck is " +
        `tsc -p ., and package.json has: ${typecheck === undefined ? "no typecheck script" : typecheck}`,
    );
  });

  it("builds the one file with Node alone", () => {
    const build = manifest.scripts?.["build"];
    assert.equal(
      build,
      "node scripts/build.js",
      "the built file is made from the source by scripts/build.js, with Node and nothing installed: the script build " +
        `is node scripts/build.js, and package.json has: ${build === undefined ? "no build script" : build}`,
    );
  });
});
