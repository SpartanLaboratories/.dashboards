// Guards which folder of src/boards/ may import from which. A module that stands directly in src/boards/ is what any
// board uses, and imports from no folder below it; runs/ holds what the two work boards share, and imports from no
// kind; a kind imports from its own folder and from what any board uses, and a work board alone also from runs/. No
// module gives on what it imports, so that a name has one place it is imported from. The specifiers are searched in
// the whole text of each file, its comments among it, since a type that JSDoc's @import or import(…) names binds a
// module as an import does. A file further down belongs to the folder of the first level it stands under.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";

const BOARDS = new URL("../../src/boards/", import.meta.url);
// The folder of what the two work boards share, and the kinds that may import from it.
const SHARED_BY_RUNS = "runs";
const WORK_BOARDS = ["work-board", "org-work-board"];

/**
 * A file of src/boards/: name, its path below there; folder, the first folder of that path, "" for one directly there.
 * @typedef {{ readonly name: string; readonly folder: string; readonly url: URL; readonly text: string }} Module
 */

/**
 * The JavaScript files of a folder and of every folder below it.
 * @param {URL} [root]  src/boards/ when left out
 * @param {string} [path]  the path from the root that is read, with a / at its end
 * @returns {readonly Module[]}
 */
function modules(root = BOARDS, path = "") {
  return readdirSync(new URL(path, root), { withFileTypes: true }).flatMap((entry) => {
    const name = `${path}${entry.name}`;
    if (entry.isDirectory()) {
      return modules(root, `${name}/`);
    }
    const url = new URL(name, root);
    const [folder = "", ...below] = name.split("/");
    return name.endsWith(".js")
      ? [{ name, folder: below.length === 0 ? "" : folder, url, text: readFileSync(url, "utf8") }]
      : [];
  });
}

/**
 * The folders below src/boards/ that a text imports from, in code and in comments: "" for a file directly there. A
 * specifier that leaves src/boards/ names none. That of an import(…) may stand between backticks.
 * @param {string} text  a file's whole text
 * @param {URL} url  the file's address, which its specifiers are relative to
 * @returns {readonly string[]}
 */
function foldersOf(text, url) {
  const specifiers = [
    // A from with the specifier in quotes after it.
    //language=RegExp
    ...text.matchAll(/\bfrom\s*(["'])([^"'\n]*)\1/gu),
    // An import with no from, bare or called, with its specifier in quotes.
    //language=RegExp
    ...text.matchAll(/\bimport\s*\(?\s*(["'`])([^"'`\n]*)\1/gu),
  ].map((match) => /** @type {string} */ (match[2]));
  return specifiers.flatMap((specifier) => {
    const target = new URL(specifier, url).href;
    if (!specifier.startsWith(".") || !target.startsWith(BOARDS.href)) {
      return [];
    }
    const parts = target.slice(BOARDS.href.length).split("/");
    return [parts.length === 1 ? "" : /** @type {string} */ (parts[0])];
  });
}

/**
 * The imports of some modules from folders they may not import from.
 * @param {readonly Module[]} files
 * @param {(module: Module) => readonly string[]} allowed  the folders a module may import from
 * @returns {readonly string[]}  a line per fault
 */
function faultsOf(files, allowed) {
  return files.flatMap((module) =>
    foldersOf(module.text, module.url)
      .filter((folder) => !allowed(module).includes(folder))
      .map((folder) => `${module.name} imports from ${folder}/`),
  );
}

/**
 * The names a list of an import or an export holds.
 * @param {string} list  its entries, with or without the braces about them
 * @param {0 | -1} side  of "a as b": 0 for a, -1 for b
 * @returns {readonly string[]}
 */
function namesIn(list, side) {
  // A brace or a comma, which parts the entries.
  //language=RegExp
  const entries = list.split(/[{},]/u).map((entry) => entry.trim());
  // The as of an entry, between white space.
  //language=RegExp
  return entries.flatMap((entry) => entry.split(/\s+as\s+/u).at(side) || []);
}

/**
 * Whether a text gives on a name of another module: it exports from one, or it exports a name it imports, in a list,
 * as its default, or as the whole value of a name it declares with const, let or var, alone or the first of several;
 * a member of a namespace it imports counts as such a name.
 * @param {string} text
 * @returns {boolean}
 */
function givesOn(text) {
  // An export that names the module it is from: of all, under a name too, or of a list, of types too.
  //language=RegExp
  if (/\bexport\s*(?:\*(?:\s*as\s+[\w$]+)?|(?:type\s*)?\{[^}]*\})\s*from\b/u.test(text)) {
    return true;
  }
  // A block comment, to its first end.
  //language=RegExp
  const code = text.replace(/\/\*[\s\S]*?\*\//gu, " ");
  // An import list, from the start of a line or a ';' to its from: what stands between import and from.
  //language=RegExp
  const lists = [...code.matchAll(/(?:^|;)\s*import\b([^"'`;]*?)\bfrom\b/gmu)];
  const imported = new Set(lists.flatMap(([, list = ""]) => namesIn(list, -1)));
  // A list that begins with a namespace: a star, as and its name.
  //language=RegExp
  const spaces = new Set(lists.flatMap(([, list = ""]) => /^\s*\*\s*as\s+([\w$]+)/u.exec(list)?.[1] ?? []));
  const exported = [
    // An export list with no word before its braces: what stands between them.
    //language=RegExp
    ...[...code.matchAll(/\bexport\s*\{([^}]*)\}/gu)].flatMap(([, list = ""]) => namesIn(list, 0)),
    // An export as the default, or of a name declared with const, let or var, whose whole value is one name, in
    // parentheses or not, up to a ';', a ',' or the end of a line: the name.
    //language=RegExp
    ...[
      ...code.matchAll(/\bexport\s+(?:default\b|(?:const|let|var)\s+[\w$]+\s*=)[\s(]*([\w$]+)[\s)]*(?:[;,]|$)/gmu),
    ].map(([, name = ""]) => name),
  ];
  const members = [
    // The same export whose whole value is a member of a name: the name before the point.
    //language=RegExp
    ...code.matchAll(
      /\bexport\s+(?:default\b|(?:const|let|var)\s+[\w$]+\s*=)[\s(]*([\w$]+)\s*\.\s*[\w$]+[\s)]*(?:[;,]|$)/gmu,
    ),
  ].map(([, name = ""]) => name);
  return exported.some((name) => imported.has(name)) || members.some((name) => spaces.has(name));
}

describe("the folders of src/boards/", () => {
  const files = modules();
  const kinds = files.filter(({ folder }) => folder !== "" && folder !== SHARED_BY_RUNS);

  it("lets a module of src/boards/ import from no folder below it", () => {
    const own = files.filter(({ folder }) => folder === "");
    assert.ok(own.length > 0, "src/boards/ holds modules of its own");
    assert.deepEqual(faultsOf(own, () => [""]), []);
    const url = new URL("run.js", BOARDS);
    assert.deepEqual(foldersOf('/** @import { Row } from "./runs/types.js" */', url), ["runs"]);
    assert.deepEqual(foldersOf('/** @typedef {import("./runs/types.js").Row} Row */', url), ["runs"]);
    assert.deepEqual(foldersOf('import { Text } from "../elements/elements.js"; import "./words.js";', url), [""]);
    assert.deepEqual(foldersOf("const held = await import(`./runs/items.js`);", url), ["runs"]);
    // A file is found however far down it stands, and belongs to the first folder of its path.
    const deep = modules(new URL("../", BOARDS)).find(({ name }) => name === "boards/plan-board/kind.js");
    assert.equal(deep?.folder, "boards");
  });

  it(
    "lets a kind import from its own folder, from what any board uses and, a work board alone, from what the runs " +
      "share",
    () => {
      assert.deepEqual(
        [...new Set(kinds.map(({ folder }) => folder))].toSorted(),
        ["org-work-board", "plan-board", "work-board"],
        "the kinds of board",
      );
      assert.deepEqual(
        faultsOf(kinds, ({ folder }) => ["", folder, ...(WORK_BOARDS.includes(folder) ? [SHARED_BY_RUNS] : [])]),
        [],
      );
    },
  );

  it("lets what the runs share import from no kind", () => {
    const shared = files.filter(({ folder }) => folder === SHARED_BY_RUNS);
    assert.ok(shared.length > 0, "src/boards/runs/ holds modules");
    assert.deepEqual(faultsOf(shared, () => ["", SHARED_BY_RUNS]), []);
  });

  it("gives on nothing that a module imports", () => {
    assert.deepEqual(files.filter(({ text }) => givesOn(text)).map(({ name }) => name), []);
    assert.ok(givesOn('export { clockOf } from "../clock.js";'));
    assert.ok(givesOn('export * from "../clock.js";'));
    assert.ok(givesOn('export * as clock from "../clock.js";'));
    const imports = 'import { clockOf, dayOf as day } from "../clock.js";\nimport * as words from "../words.js";\n';
    for (const given of [
      "export { clockOf };",
      "const own = 1;\nexport { own, day as dayOfRuns };",
      "export const clockOfRuns = clockOf;",
      "export const clockOfRuns = /** @type {() => void} */ (clockOf);",
      "export default words;",
      "export let clockOfRuns = clockOf;",
      "export var clockOfRuns = clockOf;",
      "export const clockOfRuns = clockOf, other = 1;",
      "export const clockOfRuns = words.counted;",
    ]) {
      assert.ok(givesOn(`${imports}${given}`), given);
    }
    // What a module makes of a name it imports is its own, and so is a name that another module has too.
    for (const own of [
      "const own = 1;\nexport { own };",
      "const own = 1;\nexport { own as clockOf };",
      "export const own = clockOf(1);",
      "export const own = clockOf.length;",
      "export function dayOf() {}",
    ]) {
      assert.ok(!givesOn(`${imports}${own}`), own);
    }
  });
});
