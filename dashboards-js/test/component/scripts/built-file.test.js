// Holds scripts/built-file.js on made-up modules: one whole text, each form of import and export made into the built
// file's, the order of the modules, what is left as it stands, the meaning each name keeps, the file run and required,
// and each source it refuses.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join, sep } from "node:path";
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

// The text made of LEAST with an src/a.js that has a comment of each kind and an import.
const WHOLE = `// @x/y 1.2.3: module 1 of the dashboards, whole, in one file.
// SPDX-License-Identifier: Apache-2.0
// Node >=22.12.0. require() gives what the package's entry point exports; node dashboards-js.cjs --help prints
// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the file again.
"use strict";

const $modules = {};
const $require = require;
$modules["src/a.js"] = (function () {
// A module.
const { sep } = $require("node:path");

/** One. */
const one = sep;

return { one };
})();
$modules["src/index.js"] = (function () {
;

return { one: $modules["src/a.js"].one };
})();

exports.one = $modules["src/index.js"].one;
Object.freeze(exports);

if (require.main === module) {
// p
const done = 1;
}
`;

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
  it("makes the whole text: the head from the manifest, and each module as it stands, its comments with it", () => {
    const text = '// A module.\nimport { sep } from "node:path";\n\n/** One. */\nexport const one = sep;\n';
    assert.equal(builtOf({ ...LEAST, "src/a.js": text }), WHOLE);
  });

  it("makes each of the three forms of import and export, and freezes what the file gives", () => {
    const { exports } = moduleOf(builtOf(FORMS));
    assert.deepEqual(Object.keys(exports), ["one", "deux", "sep"]);
    assert.equal(exports["one"], 41);
    assert.equal(/** @type {() => string} */ (exports["deux"])(), join("a", "b"));
    assert.ok(Object.isFrozen(exports));
  });

  it("runs each module once, after every module it imports", () => {
    // Each module but the program is run by a statement that begins a line with its place in $modules, so the paths in
    // those lines, read from the top of the built text, are the order in which the modules run.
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

  it("keeps what a global, or a name Node gives the file, means, whatever the entry point exports", () => {
    const files = {
      ...LEAST,
      "src/index.js": 'export { one } from "./a.js";\nexport { Number, exports, module, require } from "./b.js";\n',
      "src/a.js": 'export const one = Number("1");\n',
      "src/b.js":
        'export const Number = "N";\nexport const exports = "e";\n' +
        'export const module = "m";\nexport const require = "r";\n',
    };
    const given = { one: 1, Number: "N", exports: "e", module: "m", require: "r" };
    assert.deepEqual({ ...moduleOf(builtOf(files)).exports }, given);
  });

  it("declares nothing for a name passed on, which may be a global's or be imported beside it", () => {
    const text = builtOf({
      ...LEAST,
      "src/index.js": 'export { Number, base, one, start } from "./a.js";\n',
      "src/a.js":
        'import { base } from "./b.js";\nexport {\n  Number,\n  base,\n  base as start,\n} from "./b.js";\n' +
        'export const one = Number("1") + base;\n',
      "src/b.js": 'export const Number = "own";\nexport const base = 40;\n',
    });
    assert.deepEqual({ ...moduleOf(text).exports }, { Number: "own", base: 40, one: 41, start: 40 });
    // An empty statement stands on the five lines.
    assert.ok(text.includes('const { base } = $modules["src/b.js"];\n;\n\n\n\n\nconst one ='), text);
  });

  it("keeps the statements above and below a name passed on apart, where no semicolon ends the first", () => {
    const files = {
      ...LEAST,
      "src/a.js": 'export const one = Number\nexport { b } from "./b.js";\n("1")\n',
      "src/b.js": "export const b = 2;\n",
    };
    // The two joined would call it: Number("1").
    assert.equal(moduleOf(builtOf(files)).exports["one"], Number);
  });

  it("takes a name of any letters, and one that is the word as itself", () => {
    const files = {
      ...LEAST,
      "src/a.js": 'import { as, as as b, café, café as é } from "./b.js";\nexport const one = [as, b, café, é];\n',
      "src/b.js": "export const as = 1;\nexport const café = 2;\n",
    };
    assert.deepEqual(moduleOf(builtOf(files)).exports["one"], [1, 1, 2, 2]);
  });

  it("takes a module of Node's own by Node's require, whatever a module calls require", () => {
    const files = {
      ...LEAST,
      "src/index.js": 'export { one, sep } from "./a.js";\n',
      "src/a.js":
        'import { join } from "node:path";\nexport { sep } from "node:path";\n' +
        'function require() {\n  return "own";\n}\nexport const one = join("a", require());\n',
    };
    assert.deepEqual({ ...moduleOf(builtOf(files)).exports }, { one: join("a", "own"), sep });
  });

  it("reads a line end of two characters as a line feed", () => {
    const text = builtOf({ ...LEAST, "src/a.js": "export const one = `a\r\nb`;\r\n" });
    assert.equal(moduleOf(text).exports["one"], "a\nb");
    assert.ok(!text.includes("\r"));
  });

  it("leaves the first line of the program empty where it names an interpreter", () => {
    const text = builtOf({ ...LEAST, "bin/dashboards.js": "#!/usr/bin/env node\n// p\nconst done = 1;\n" });
    assert.equal(text, builtOf({ ...LEAST, "bin/dashboards.js": "\n// p\nconst done = 1;\n" }));
  });

  it("runs the program where the file is run, and not where it is required", () => {
    const program = 'import { one } from "../src/a.js";\n\nmodule.ran = one;\n';
    const text = builtOf({ ...LEAST, "bin/dashboards.js": program });
    assert.ok(!Object.hasOwn(moduleOf(text), "ran"));
    assert.equal(moduleOf(text, true).ran, 1);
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
      "export const n\\u0061me = 1;",
      "export {};",
      'import { default as b } from "./b.js";',
      'import { default as path } from "node:path";',
      'export { b as default } from "./b.js";',
      'import {\n  b, // the b\n} from "./b.js";',
      'import { "b" as b } from "./b.js";',
      "const b = `\nimport it`;",
    ]) {
      // Each statement starts on line 2 of src/a.js and is refused there, but the const statement: its import stands on
      // the second line of a template, which is line 3.
      const line = statement.startsWith("const") ? 3 : 2;
      const files = {
        ...LEAST,
        "src/a.js": `export const one = 1;\n${statement}\n`,
        "src/b.js": "export const b = 1;\n",
      };
      const message = `src/a.js, line ${line}: an import or an export of a form the built file is not made from`;
      assert.throws(() => builtOf(files), { message }, statement);
    }
    const program = { ...LEAST, "bin/dashboards.js": "#!/usr/bin/env node\n\nexport default 1;\n" };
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
