// Holds scripts/built-file.js on made-up modules: each form of import and export made into the built file's, the order
// of the modules, what is left as it stands, the file run and required, and each source it refuses.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join } from "node:path";
import { describe, it } from "node:test";
import { Script } from "node:vm";
import { builtFile } from "../../../scripts/built-file.js";

const requireNode = createRequire(import.meta.url);

/** @typedef {{ readonly [path: string]: string }} Files */

const MANIFEST = JSON.stringify({
  name: "@x/y",
  version: "1.2.3",
  license: "Apache-2.0",
  engines: { node: ">=22.12.0" },
});

/** @type {Files} */
const LEAST = Object.freeze({
  "package.json": MANIFEST,
  "src/index.js": 'export { one } from "./a.js";\n',
  "src/a.js": "export const one = 1;\n",
  "bin/dashboards.js": "// p\nconst done = 1;\n",
});

// Every form at once, two modules with a name of their own, hidden, that is the same, and a module that two others
// import.
/** @type {Files} */
const FORMS = Object.freeze({
  ...LEAST,
  "src/index.js": 'export {\n  one,\n  two as deux,\n} from "./a.js";\nexport { sep } from "./b/c.js";\n',
  "src/a.js":
    'import { base as start } from "./b/shared.js";\n' +
    'import { join } from "node:path";\n\n' +
    "const hidden = start;\n" +
    "export const one = hidden + 1;\n\n" +
    '/** Two. */\nexport function two() {\n  return join("a", "b");\n}\n',
  "src/b/shared.js": "export const base = 40;\n",
  "src/b/c.js":
    'import { one } from "../a.js";\nimport { base } from "./shared.js";\n\n' +
    'const hidden = "other";\nexport const sep = `${hidden} ${base} ${one}`;\n',
});

/**
 * The text made of some files.
 * @param {Files} files
 * @returns {string}
 */
function builtOf(files) {
  return builtFile((path) => {
    const text = files[path];
    if (text === undefined) {
      throw new Error(`no file ${path}`);
    }
    return text;
  });
}

/**
 * Runs a made text as Node runs a CommonJS file.
 * @param {string} text
 * @param {boolean} asProgram  whether the file is run, and not required
 * @returns {{ readonly exports: { readonly [name: string]: unknown }; readonly ran?: unknown }}  its module
 */
function moduleOf(text, asProgram = false) {
  const module = { exports: {} };
  const require = Object.assign((/** @type {string} */ name) => requireNode(name), {
    main: asProgram ? module : undefined,
  });
  new Function("module", "exports", "require", text)(module, module.exports, require);
  return module;
}

describe("scripts/built-file.js", () => {
  it("makes each of the three forms of import and export, and freezes what the file gives", () => {
    const { exports } = moduleOf(builtOf(FORMS));
    assert.deepEqual(Object.keys(exports), ["one", "deux", "sep"]);
    assert.equal(exports["one"], 41);
    assert.equal(/** @type {() => string} */ (exports["deux"])(), join("a", "b"));
    assert.ok(Object.isFrozen(exports));
  });

  it("runs each module once, after every module it imports", () => {
    //language=RegExp
    const order = [...builtOf(FORMS).matchAll(/^\$modules\["([^"]+)"\] =/gmu)].map((match) => match[1]);
    assert.deepEqual(order, ["src/b/shared.js", "src/a.js", "src/b/c.js", "src/index.js"]);
  });

  it("keeps the equal names of two modules apart", () => {
    assert.equal(moduleOf(builtOf(FORMS)).exports["sep"], "other 40 41");
  });

  it("keeps a function's text as it is", () => {
    assert.ok(builtOf(FORMS).includes('function two() {\n  return join("a", "b");\n}'));
  });

  it("reads a line end of two characters as a line feed", () => {
    const text = builtOf({ ...LEAST, "src/a.js": "export const one = `a\r\nb`;\r\n" });
    assert.equal(moduleOf(text).exports["one"], "a\nb");
    assert.ok(!text.includes("\r"));
  });

  it("leaves out the first line of the program that names its interpreter", () => {
    const text = builtOf({ ...LEAST, "bin/dashboards.js": "#!/usr/bin/env node\n// p\nconst done = 1;\n" });
    assert.ok(!text.includes("#!"));
    assert.equal(text, builtOf(LEAST));
  });

  it("runs the program where the file is run, and not where it is required", () => {
    const program = 'import { one } from "../src/a.js";\n\nmodule.ran = one;\n';
    const text = builtOf({ ...LEAST, "bin/dashboards.js": program });
    assert.ok(!Object.hasOwn(moduleOf(text), "ran"));
    assert.equal(moduleOf(text, true).ran, 1);
  });

  it("writes the head from the manifest", () => {
    const head =
      "// @x/y 1.2.3: module 1 of the dashboards, whole, in one file.\n" +
      "// SPDX-License-Identifier: Apache-2.0\n" +
      "// Node >=22.12.0. require() gives what the package's entry point exports; node dashboards-js.cjs --help " +
      "prints\n" +
      "// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the " +
      "file again.\n";
    assert.equal(builtOf(LEAST).slice(0, head.length), head);
  });

  it("refuses any other form of import or export, by its file and its line", () => {
    for (const statement of [
      "export default 1;",
      "export class One {}",
      'export * from "./b.js";',
      "export { one };",
      'import b from "./b.js";',
      'import * as b from "./b.js";',
      'import "./b.js";',
      "import { b } from './b.js';",
      "export const { b } = { b: 1 };",
      "export async function b() {}",
      "export let b = 1;",
      "export {};",
      "const b = `\nimport it`;",
    ]) {
      const line = statement.startsWith("const") ? 3 : 2;
      const files = {
        ...LEAST,
        "src/a.js": `export const one = 1;\n${statement}\n`,
        "src/b.js": "export const b = 1;\n",
      };
      const message = `src/a.js, line ${line}: an import or an export of a form the built file is not made from`;
      assert.throws(() => builtOf(files), { message }, statement);
    }
    const program = { ...LEAST, "bin/dashboards.js": "// p\n\nexport default 1;\n" };
    assert.throws(() => builtOf(program), {
      message: "bin/dashboards.js, line 3: an import or an export of a form the built file is not made from",
    });
  });

  it("refuses a name that its module does not export", () => {
    const files = {
      ...LEAST,
      "src/a.js": 'import { b, c } from "./b.js";\nexport const one = b + c;\n',
      "src/b.js": "export const b = 1, c = 2;\n",
    };
    assert.throws(() => builtOf(files), {
      message: "src/a.js imports c from src/b.js, where the built file finds no export of that name",
    });
  });

  it("refuses a package and a file outside the package", () => {
    for (const specifier of ["ajv", "../../contract/x.js"]) {
      const files = { ...LEAST, "src/a.js": `import { x } from "${specifier}";\nexport const one = x;\n` };
      assert.throws(() => builtOf(files), {
        message: `src/a.js imports ${specifier}, which is no file of the package and no module of Node's own`,
      });
    }
  });

  it("passes on what the reading throws", () => {
    const files = { ...LEAST, "src/a.js": 'import { x } from "./missing.js";\nexport const one = x;\n' };
    assert.throws(() => builtOf(files), { message: "no file src/missing.js" });
  });

  it("refuses modules that import one another in a circle", () => {
    const circle = {
      ...LEAST,
      "src/a.js": 'import { b } from "./b.js";\nexport const one = b;\n',
      "src/b.js": 'import { one } from "./a.js";\nexport const b = one;\n',
    };
    assert.throws(() => builtOf(circle), {
      message:
        "src/index.js imports src/a.js imports src/b.js imports src/a.js: " +
        "a circle of imports has no order to run in",
    });
    const itself = { ...LEAST, "src/a.js": 'import { one as b } from "./a.js";\nexport const one = b;\n' };
    assert.throws(() => builtOf(itself), {
      message: "src/index.js imports src/a.js imports src/a.js: a circle of imports has no order to run in",
    });
  });

  it("leaves what is no script to the compiler", () => {
    const files = { ...LEAST, "src/a.js": '  import { join } from "node:path";\nexport const one = join;\n' };
    const text = builtOf(files);
    assert.throws(() => new Script(text), { name: "SyntaxError" });
  });
});
