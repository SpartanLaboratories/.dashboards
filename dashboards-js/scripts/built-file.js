// The text of the package's one built file: all of module 1 as one CommonJS file for Node, which a program requires, or
// which runs as the package's own program does. It is made from the source alone. Each module's text goes in with a
// scope of its own, a function's or, for the program, a block's, so that no name of one module meets another's. Three
// things are changed in the text, and all else stands as it is: its imports and its exports take the built file's form,
// each line end of two characters, CRLF, becomes a line feed, and a first line that names an interpreter (#!) is left
// empty. So the source text of a function, which the preview puts in its page, is what it is in the source, its lines
// ended by line feeds. A name means what it means in the source: a module's scope declares nothing that the module does
// not, and at its top level the file declares only $modules and $require.
import { posix } from "node:path";

/**
 * The reading of the package's files: the text of one, by its path from the package's folder, with / between folders.
 * @typedef {(path: string) => string} ReadText
 */

/**
 * A module in the built file's form: its code, and the names it exports, in the order it does, each with the code that
 * gives its value.
 * @typedef {{ readonly code: string; readonly names: ReadonlyMap<string, string> }} BuiltModule
 */

// The package's entry point, whose exports the file gives, and its program, which runs where the file is run.
const ENTRY = "src/index.js";
const PROGRAM = "bin/dashboards.js";

// The start of an import or an export statement: either word at the start of a line, where the source has nothing else
// that begins so.
//language=RegExp
const STATEMENT = /^(?:import|export)\b/gmu;
// Names in braces, on one line or over several, imported or passed on from the module in double quotes: names alone,
// with no comment among them, and none of them default, which require() does not give. The first word is the
// statement's, which STATEMENT has found to be import or export.
//language=RegExp
const FROM = /(\w+) (\{(?![^}]*\bdefault\b)[\p{ID_Continue}$,\s]*\}) from "([^"\n]+)";/uy;
// The word export before the declaration of a const or a function, and the whole name declared.
//language=RegExp
const DECLARED = /export (?=(?:const|function) ([\p{ID_Continue}$]+)[\s=(])/uy;
// The word as between a name of a list, which may be as itself, and the name the list gives it.
//language=RegExp
const AS = /(?<=[\p{ID_Continue}$])\s+as\s+/gu;
// The first line of a program that names its interpreter.
//language=RegExp
const INTERPRETER = /^#!.*/u;

//region One module
/**
 * The names of a list in braces, in its order: each as its own module exports it, and as the list has it, which an as
 * renames.
 * @param {string} list
 * @returns {readonly { readonly exported: string; readonly local: string }[]}
 */
function namesIn(list) {
  return list
    .slice(1, -1)
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry !== "")
    .map((entry) => {
      const [exported = "", local = exported] = entry.split(AS);
      return { exported, local };
    });
}

/**
 * A module in the built file's form. What it imports from another is a const of the same names on the same lines. What
 * it passes on from another it does not declare, as in the source: an empty statement stands on the same lines. The
 * word export before a declaration goes. All else stands as it is, on the line it had. Pure but for what valueOf does.
 * @param {string} path  the module's path, for a refusal
 * @param {string} text  its text, its lines ended by line feeds
 * @param {(specifier: string, asked: readonly string[]) => string} valueOf  the code whose value is the module a
 *   specifier names, of which the names asked are taken
 * @returns {BuiltModule}
 * @throws {Error} for an import or an export of any other form, naming the file and the line, and whatever valueOf
 *   throws.
 */
function builtModule(path, text, valueOf) {
  /** @type {Map<string, string>} */
  const names = new Map();
  let code = "";
  let end = 0;
  for (const { index } of text.matchAll(STATEMENT)) {
    // Both expressions are sticky: each matches only at its lastIndex, set here to the statement's start.
    FROM.lastIndex = index;
    DECLARED.lastIndex = index;
    const from = FROM.exec(text);
    const declared = DECLARED.exec(text);
    code += text.slice(end, index);
    if (from !== null) {
      const [whole, word, list = "", specifier = ""] = from;
      const taken = namesIn(list);
      const value = valueOf(specifier, taken.map(({ exported }) => exported));
      if (word === "export") {
        // The semicolon stays: without it, a statement above that ends in none would join the one below.
        // The line feeds keep each later line of the module where the source has it.
        code += `;${"\n".repeat(whole.split("\n").length - 1)}`;
        for (const { exported, local } of taken) {
          names.set(local, `${value}.${exported}`);
        }
      } else {
        // The list becomes a destructuring pattern, in which a colon stands for the word as.
        code += `const ${list.replaceAll(AS, ": ")} = ${value};`;
      }
      end = index + whole.length;
    } else if (declared !== null) {
      const [whole, name = ""] = declared;
      names.set(name, name);
      end = index + whole.length;
    } else {
      const line = text.slice(0, index).split("\n").length;
      throw new Error(`${path}, line ${line}: an import or an export of a form the built file is not made from`);
    }
  }
  return { code: code + text.slice(end), names };
}
//endregion

//region The whole file
/**
 * The modules that some modules reach by their imports, those among them, in the order Node runs them: each once,
 * after every module it imports.
 * @param {ReadText} read
 * @param {readonly string[]} paths
 * @returns {ReadonlyMap<string, BuiltModule>}  by path
 * @throws {Error} naming the file, for an import of a package, of a file outside the package or of a name its module
 *   does not export, for modules that import one another in a circle and for a form builtModule refuses, and whatever
 *   read throws.
 */
function modulesOf(read, paths) {
  /** @type {Map<string, BuiltModule>} */
  const modules = new Map();
  /**
   * @param {string} path
   * @param {readonly string[]} above  the modules whose imports lead here, the first of them first
   */
  const add = (path, above) => {
    if (above.includes(path)) {
      throw new Error(`${[...above, path].join(" imports ")}: a circle of imports has no order to run in`);
    }
    if (modules.has(path)) {
      return;
    }
    // Lines end in a line feed whatever the checkout has, so that the file has the same bytes on every system. The
    // interpreter's line is for a file of its own alone, and is left empty, so that a refusal names the source's line.
    const text = read(path).replaceAll("\r\n", "\n").replace(INTERPRETER, "");
    const built = builtModule(path, text, (specifier, asked) => {
      if (specifier.startsWith("node:")) {
        return `$require(${JSON.stringify(specifier)})`;
      }
      const target = posix.join(posix.dirname(path), specifier);
      if (!specifier.startsWith(".") || target.startsWith("../")) {
        throw new Error(`${path} imports ${specifier}, which is no file of the package and no module of Node's own`);
      }
      add(target, [...above, path]);
      // A const would be given undefined for a name its module does not export, where an import ends the program.
      const missing = asked.find((name) => modules.get(target)?.names.has(name) !== true);
      if (missing !== undefined) {
        throw new Error(`${path} imports ${missing} from ${target}, where the built file finds no export of that name`);
      }
      return `$modules[${JSON.stringify(target)}]`;
    });
    modules.set(path, built);
  };
  for (const path of paths) {
    add(path, []);
  }
  return modules;
}

/**
 * The text of the built file: its head, with the package's name and version from the manifest; every module the entry
 * point and the program reach, each run once; the entry point's exports as the file's own, frozen; and the program,
 * where the file is run and not required. The same source gives the same text on every system. Pure but for what read
 * does.
 * @param {ReadText} read
 * @returns {string}
 * @throws {Error} for a module the file cannot be made from, naming the module's file, and whatever read throws.
 * @throws {SyntaxError} for a manifest that is not JSON, without naming it.
 * @throws {TypeError} for a manifest that is null or has no engines, without naming it.
 */
export function builtFile(read) {
  const { name, version, license, engines } = JSON.parse(read("package.json"));
  const modules = modulesOf(read, [ENTRY, PROGRAM]);
  const parts = [...modules]
    .filter(([path]) => path !== PROGRAM)
    .map(
      ([path, { code, names }]) => `$modules[${JSON.stringify(path)}] = (function () {
${code}
return { ${[...names].map(([given, value]) => (given === value ? given : `${given}: ${value}`)).join(", ")} };
})();
`,
    );
  // Each name is set on a line of its own, a form in which Node finds the names for an import by name, and none is made
  // a const, which would stand in every module for a global of the same name.
  const exported = [.../** @type {BuiltModule} */ (modules.get(ENTRY)).names.keys()].map(
    (given) => `exports.${given} = $modules[${JSON.stringify(ENTRY)}].${given};\n`,
  );
  return `// ${name} ${version}: module 1 of the dashboards, whole, in one file.
// SPDX-License-Identifier: ${license}
// Node ${engines.node}. require() gives what the package's entry point exports; node dashboards-js.cjs --help prints
// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the file again.
"use strict";

const $modules = {};
const $require = require;
${parts.join("")}
${exported.join("")}Object.freeze(exports);

if (require.main === module) {
${/** @type {BuiltModule} */ (modules.get(PROGRAM)).code}}
`;
}
//endregion
