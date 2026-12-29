// Guards the code of src/, bin/ and scripts/. No file of the three imports a package: each import, static or dynamic,
// is relative or names one of Node's own modules. No file of src/ or bin/ imports dynamically, since the built file
// holds only what is imported statically. The folders of src/ that are pure are held further: each JavaScript file in
// them imports only files of src/, by a relative specifier that ends in .js, and names nothing that reaches outside the
// package's own code: no Node module, no file, no clock, no randomness, no network and no timer, save for the
// allowances below, each for one file and one thing. The words are searched in the code with its comments taken out, as
// whole words, so that a name such as validate or update is no find. The program of bin/ is held to set its exit code
// and never to end the process itself, which can cut off what it writes to a pipe.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

//region What the code is held to
// The folders of src/ whose code is pure.
const PURE_FOLDERS = ["boards", "elements", "kinds", "preview"];
const SRC = new URL("../../src/", import.meta.url);
const BIN = new URL("../../bin/", import.meta.url);
const SCRIPTS = new URL("../../scripts/", import.meta.url);

/**
 * What one file of a pure folder may do beyond the rule: import one module, or name one word.
 * @typedef {{ readonly file: string; readonly imports?: string; readonly names?: string }} Allowance
 */

// The preview takes the hash of its script for the page's policy, and its script reads the document's stamps as dates
// in the page, where it runs.
/** @type {readonly Allowance[]} */
const ALLOWANCES = Object.freeze([
  Object.freeze({ file: "preview/script.js", imports: "node:crypto" }),
  Object.freeze({ file: "preview/page-script.js", names: "Date" }),
]);

// What pure code never names, each as a whole word or a call.
const FORBIDDEN = [
  //language=RegExp
  /\bimport\.meta\b/u,
  //language=RegExp
  /\brequire\s*\(/u,
  //language=RegExp
  /\bprocess\b/u,
  //language=RegExp
  /\breadFile\w*/u,
  //language=RegExp
  /\breaddir\w*/u,
  //language=RegExp
  /\bDate\b/u,
  //language=RegExp
  /\bperformance\b/u,
  //language=RegExp
  /\bMath\.random\b/u,
  //language=RegExp
  /\bfetch\b/u,
  //language=RegExp
  /\bsetTimeout\b/u,
  //language=RegExp
  /\bsetInterval\b/u,
];
//endregion

//region Reading the code
/**
 * The JavaScript files of a folder of the package, and of the folders below it, as addresses.
 * @param {URL} folder
 * @returns {readonly URL[]}
 */
function filesIn(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      return filesIn(new URL(`${entry.name}/`, folder));
    }
    return entry.name.endsWith(".js") ? [new URL(entry.name, folder)] : [];
  });
}

/**
 * A file's code with its comments taken out: what stands in a string, a template or a regular expression is kept as
 * it is, and each comment becomes a space.
 * @param {string} text
 * @returns {string}
 */
function withoutComments(text) {
  let out = "";
  let index = 0;
  // For each template whose ${ } the scan is in, the count of braces open in the ${ }.
  /** @type {number[]} */
  const templates = [];
  // Whether a '/' here begins a regular expression: after an operator, an opening bracket or a keyword, not a value.
  let regexAllowed = true;
  /**
   * Keeps a string, a regular expression or a part of a template, from its first character, the one at index, to its
   * end, or to the ${ in a template.
   * @param {string} close  the character that ends it
   */
  const keepLiteral = (close) => {
    let end = index + 1;
    let inClass = false;
    while (end < text.length) {
      const at = text[end];
      if (at === "\\") {
        end += 2;
        continue;
      }
      if (close === "/" && at === "[") {
        inClass = true;
      } else if (close === "/" && at === "]") {
        inClass = false;
      } else if (at === close && !inClass) {
        break;
      } else if (close === "`" && at === "$" && text[end + 1] === "{") {
        templates.push(0);
        end += 1;
        break;
      }
      end += 1;
    }
    out += text.slice(index, end + 1);
    // After a closed string, template or regular expression, a '/' divides. After a part of a template that opens a ${,
    // it begins a regular expression.
    regexAllowed = text[end] === "{";
    index = end + 1;
  };
  while (index < text.length) {
    const char = /** @type {string} */ (text[index]);
    const next = text[index + 1];
    if (char === "/" && next === "/") {
      const end = text.indexOf("\n", index);
      index = end === -1 ? text.length : end;
      out += " ";
    } else if (char === "/" && next === "*") {
      const end = text.indexOf("*/", index + 2);
      index = end === -1 ? text.length : end + 2;
      out += " ";
    } else if (char === '"' || char === "'" || char === "`" || (char === "/" && regexAllowed)) {
      keepLiteral(char);
    } else if (char === "}" && templates.at(-1) === 0) {
      // The end of a ${ }: the template goes on from here.
      templates.pop();
      keepLiteral("`");
    } else {
      if (templates.length > 0 && (char === "{" || char === "}")) {
        templates[templates.length - 1] = /** @type {number} */ (templates.at(-1)) + (char === "{" ? 1 : -1);
      }
      //language=RegExp
      if (!/\s/u.test(char)) {
        //language=RegExp
        regexAllowed = /[(,=:[!&|?{};+\-*%<>~^]/u.test(char) || /\b(?:return|typeof|case|of|in)$/u.test(out + char);
      }
      out += char;
      index += 1;
    }
  }
  return out;
}

/**
 * The code of each file read so far, by the file's address.
 * @type {Map<string, string>}
 */
const codes = new Map();

/**
 * A file's code with its comments taken out, which takes some time and is done once for each file, however many cases
 * read it.
 * @param {URL} file
 * @returns {string}
 */
function codeOf(file) {
  const code = codes.get(file.href) ?? withoutComments(readFileSync(file, "utf8"));
  codes.set(file.href, code);
  return code;
}

/**
 * The specifiers a module's code imports or re-exports from, statically and dynamically.
 * @param {string} code  the code, with its comments taken out
 * @returns {{ readonly fixed: readonly string[]; readonly dynamic: readonly string[] }}  the static specifiers, and
 *   the text of each dynamic import's argument
 */
function specifiersOf(code) {
  const fixed = [
    // An import or an export with a from, over one line or several, and the specifier in quotes after it.
    //language=RegExp
    ...code.matchAll(/\b(?:import|export)\b[^;"'`]*?\bfrom\s*(["'])([^"']*)\1/gu),
    // An import with no from: the specifier in quotes stands right after the word.
    //language=RegExp
    ...code.matchAll(/\bimport\s*(["'])([^"']*)\1/gu),
  ].map((match) => /** @type {string} */ (match[2]));
  // An import that is called, import(…), and its argument, up to the first closing parenthesis.
  //language=RegExp
  const dynamic = [...code.matchAll(/\bimport\s*\(\s*([^)]*)\)/gu)].map((match) => /** @type {string} */ (match[1]));
  return { fixed, dynamic };
}
//endregion

//region The faults of its imports
/**
 * The faults of a pure module's imports: each specifier, static or dynamic, that is no relative specifier, does not end
 * in .js, or names no file of src/, and that no allowance of the module's names.
 * @param {URL} file  the module's address
 * @param {string} code  its code, with its comments taken out
 * @returns {readonly string[]}
 */
function importFaults(file, code) {
  const name = fileURLToPath(file);
  /** @type {string[]} */
  const faults = [];
  const { fixed, dynamic } = specifiersOf(code);
  /**
   * @param {string} specifier
   * @param {string} how  how the module imports it: "" or " dynamically"
   */
  const check = (specifier, how) => {
    if (allowancesOf(file).some(({ imports }) => imports === specifier)) {
      return;
    }
    const target = new URL(specifier, file);
    if (!specifier.startsWith("./") && !specifier.startsWith("../")) {
      faults.push(`${name} imports ${specifier}${how}, which is no relative specifier`);
    } else if (!specifier.endsWith(".js")) {
      faults.push(`${name} imports ${specifier}${how}, which does not end in .js`);
    } else if (!target.href.startsWith(SRC.href) || !existsSync(target)) {
      faults.push(`${name} imports ${specifier}${how}, which is no file of src/`);
    }
  };
  for (const specifier of fixed) {
    check(specifier, "");
  }
  // A dynamic import's argument is held as a static specifier where it is a string written whole, a template with no
  // ${ } among them; any other argument names no fixed file.
  for (const argument of dynamic) {
    //language=RegExp
    const literal = /^\s*(["'`])([^"'`$\\]*)\1\s*$/u.exec(argument);
    if (literal === null) {
      faults.push(`${name} imports ${argument} dynamically, which is no fixed specifier`);
    } else {
      check(/** @type {string} */ (literal[2]), " dynamically");
    }
  }
  return faults;
}

/**
 * The allowances of a file.
 * @param {URL} file
 * @returns {readonly Allowance[]}
 */
function allowancesOf(file) {
  return ALLOWANCES.filter((allowance) => new URL(allowance.file, SRC).href === file.href);
}

/**
 * The faults of a module's imports against the rule for every file of src/, bin/ and scripts/: each specifier that is
 * neither relative nor one of Node's own modules, and each dynamic import that names no fixed module.
 * @param {string} code  its code, with its comments taken out
 * @returns {readonly string[]}
 */
function packageFaults(code) {
  const { fixed, dynamic } = specifiersOf(code);
  // Reads an argument that is one string or template written whole, with no quote, $ or backslash in it, and takes its
  // content. Any other argument stays as it is.
  //language=RegExp
  const quoted = dynamic.map((argument) => /^\s*(["'`])([^"'`$\\]*)\1\s*$/u.exec(argument)?.[2] ?? argument);
  //language=RegExp
  return [...fixed, ...quoted].filter((specifier) => !/^(?:\.{1,2}\/|node:)/u.test(specifier));
}
//endregion

//region The cases
describe("src/", () => {
  const files = PURE_FOLDERS.flatMap((folder) => filesIn(new URL(`${folder}/`, SRC)));

  it("holds files in each pure folder", () => {
    for (const folder of PURE_FOLDERS) {
      assert.ok(
        files.some((file) => file.href.startsWith(new URL(`${folder}/`, SRC).href)),
        `src/${folder}/ holds JavaScript files`,
      );
    }
  });

  it("imports only files of src/, each by a relative specifier that ends in .js", () => {
    const faults = files.flatMap((file) => importFaults(file, codeOf(file)));
    assert.deepEqual(faults, [], "pure code imports only files of src/");
  });

  it("uses each of its allowances", () => {
    for (const { file, imports, names } of ALLOWANCES) {
      const code = codeOf(new URL(file, SRC));
      if (imports !== undefined) {
        assert.ok(specifiersOf(code).fixed.includes(imports), `${file} imports ${imports}`);
      }
      if (names !== undefined) {
        //language=RegExp
        assert.ok(new RegExp(`\\b${names}\\b`, "u").test(code), `${file} names ${names}`);
      }
    }
  });

  it("imports no package, in any file of src/, bin/ or scripts/", () => {
    const all = [SRC, BIN, SCRIPTS].filter((folder) => existsSync(folder)).flatMap((folder) => filesIn(folder));
    assert.ok(all.length > files.length, "the files of src/ outside the pure folders are among them");
    assert.ok(all.some((file) => file.href.startsWith(SCRIPTS.href)), "a file of scripts/ is among them");
    const faults = all.flatMap((file) => {
      const code = codeOf(file);
      return packageFaults(code).map((name) => `${fileURLToPath(file)} imports ${name}`);
    });
    assert.deepEqual(faults, []);
    const mixed = 'import "ajv"; import a from "./a.js"; await import("node:fs"); await import("ajv/x.js"); import(b);';
    assert.deepEqual(packageFaults(mixed), ["ajv", "ajv/x.js", "b"]);
  });

  const statically = "the built file holds what is imported statically";
  it(`imports nothing dynamically, in any file of src/ or bin/: ${statically}`, () => {
    const faults = [SRC, BIN].flatMap(filesIn).flatMap((file) => {
      const { dynamic } = specifiersOf(codeOf(file));
      return dynamic.map((argument) => `${fileURLToPath(file)} imports ${argument} dynamically`);
    });
    assert.deepEqual(faults, []);
  });

  it("sets the exit code of the program in bin/, and never ends the process there", () => {
    const code = codeOf(new URL("dashboards.js", BIN));
    //language=RegExp
    assert.match(code, /\bprocess\.exitCode = outcome\.code;/u);
    // The word alone, so that process.exit is found by whatever way it is reached; exitCode is another word.
    //language=RegExp
    assert.doesNotMatch(code, /\bexit\b/u);
  });

  it("holds a dynamic import to a file of src/ as a static one, and refuses one of no fixed specifier", () => {
    const file = new URL("elements/module.js", SRC);
    assert.deepEqual(importFaults(file, 'const a = import("./build.js"); const b = import(`../kinds/ids.js`);'), []);
    const refused = [
      'import("../../../contract/schema/board-elements/1.schema.json")',
      'import("../../../contract/scripts/check.js")',
      'import("./missing.js")',
      'import("./build")',
      "import(`./${name}.js`)",
      "import(name)",
    ];
    for (const code of refused) {
      assert.equal(importFaults(file, code).length, 1, code);
    }
  });

  it("names nothing that reaches outside the package's own code", () => {
    /** @type {string[]} */
    const faults = [];
    for (const file of files) {
      const code = codeOf(file);
      for (const word of FORBIDDEN) {
        const found = word.exec(code);
        if (found !== null && !allowancesOf(file).some(({ names }) => names === found[0])) {
          faults.push(`${fileURLToPath(file)} names ${found[0]}`);
        }
      }
    }
    assert.deepEqual(faults, [], "pure code reads no file, clock, randomness, network or timer");
  });

  it("takes out comments and keeps strings, templates and regular expressions", () => {
    const code = [
      'const a = "// kept"; // gone Date',
      "/* gone process */ const b = `x ${a + `y ${1}`} // kept`;",
      "const c = /\\/\\/[/]x/u.test(b) ? 1 / 2 : 3; /** gone fetch */",
    ].join("\n");
    const stripped = withoutComments(code);
    assert.ok(stripped.includes('"// kept"') && stripped.includes("// kept`") && stripped.includes("/\\/\\/[/]x/u"));
    //language=RegExp
    assert.ok(!/Date|process|fetch|gone/u.test(stripped), stripped);
  });
});
//endregion
