// What the tests of the preview share: the documents it is drawn from, a strict reader of the page's own HTML, and a
// stand-in for a browser that runs a page's own script and keeps what it does. It reads files only, and keeps nothing
// between calls. Its name does not end in .test.js, so no test set runs it as a test.
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { listJson, listJsonBelow, readContractJson } from "../contract/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */
/** @import { Box } from "../../../src/preview/page-script.js" */

//region The documents
/**
 * A document the preview draws, with its name: its group and its file's path in the group for one of the contract's,
 * such as "valid/minimal.json", else its file's name.
 * @typedef {{ readonly name: string; readonly document: Tree }} DrawnDocument
 */

/**
 * The documents the preview is held to: every valid and every newer document of the contract, the fixture boards'
 * expected documents, and the document the browser checks are made on. Each is parsed once and shared: no test changes
 * one.
 * @type {readonly DrawnDocument[]}
 */
export const drawnDocuments = Object.freeze([
  ...["valid", "newer"].flatMap((group) =>
    listJson(`fixtures/board-elements/${group}`).map((file) => ({
      name: `${group}/${file}`,
      document: treeOf(readContractJson(`fixtures/board-elements/${group}/${file}`)),
    })),
  ),
  ...listJsonBelow("fixtures/expected").map((path) => ({
    name: `expected/${path}`,
    document: treeOf(readContractJson(`fixtures/expected/${path}`)),
  })),
  {
    name: "browser-check.json",
    document: treeOf(JSON.parse(readFileSync(new URL("browser-check.json", import.meta.url), "utf8"))),
  },
]);

/**
 * A parsed document as the tree a valid one is.
 * @param {unknown} document
 * @returns {Tree}
 */
function treeOf(document) {
  return /** @type {Tree} */ (document);
}
//endregion

//region Reading a page
/**
 * An element of a page: its name, its attributes as the browser reads them, the elements it holds, and the text that
 * stands directly in it.
 * @typedef {{
 *   readonly name: string;
 *   readonly attributes: Map<string, string>;
 *   readonly children: readonly PageNode[];
 *   text: string;
 * }} PageNode
 */

// Elements with no end tag.
const VOID = new Set(["meta", "input"]);
// Elements whose text is read as it stands, up to their own end tag.
const RAW = new Set(["script", "style"]);

// A start tag from its place: a lower-case name; attributes, each after one space, with a value in double quotes or
// none; and a "/" before the end of one that closes itself.
//language=RegExp
const START_TAG = /<([a-z][a-z0-9]*)((?: [A-Za-z-]+(?:="[^"<]*")?)*)(\/?)>/uy;
// An end tag from its place.
//language=RegExp
const END_TAG = /<\/([a-z][a-z0-9]*)>/uy;
// One attribute of a start tag: its name, and its value where it has one.
//language=RegExp
const ATTRIBUTE = / ([A-Za-z-]+)(?:="([^"]*)")?/gu;
// An ampersand, with the entity it begins where it begins one the preview writes.
//language=RegExp
const ENTITY = /&(amp;|lt;|gt;|quot;|#39;)?/gu;
/** @type {ReadonlyMap<string, string>} */
const ENTITIES = new Map([["amp;", "&"], ["lt;", "<"], ["gt;", ">"], ["quot;", '"'], ["#39;", "'"]]);

/**
 * A text with its entities read.
 * @param {string} text
 * @returns {string}
 * @throws {Error} for an ampersand that begins none of the entities the preview writes.
 */
function unescaped(text) {
  return text.replace(ENTITY, (found, name) => {
    const character = ENTITIES.get(name);
    if (character === undefined) {
      throw new Error(`a bare ampersand stands in ${JSON.stringify(text.slice(0, 80))}: ${found}`);
    }
    return character;
  });
}

/**
 * Reads a page of the preview, strictly: the doctype, then one root; every tag in lower case, its attributes in double
 * quotes and each once; every tag closed in its turn, but for meta and input, which have no end tag, and for one that
 * closes itself, inside an SVG alone. No depth of tags exhausts the stack.
 * @param {string} html
 * @returns {{ readonly root: PageNode; readonly all: readonly PageNode[]; readonly depth: number }}  the root, every
 *   element in document order, and the deepest nesting of tags
 * @throws {Error} for anything else: a tag left open or closed out of turn among them.
 */
export function readHtml(html) {
  const doctype = "<!doctype html>\n";
  if (!html.startsWith(doctype)) {
    throw new Error("the page does not begin with its doctype");
  }
  /** @type {PageNode[]} */
  const all = [];
  /** @type {(PageNode & { children: PageNode[] })[]} */
  const open = [];
  /** @type {PageNode[]} */
  const roots = [];
  let svg = 0;
  let depth = 0;
  let at = doctype.length;
  while (at < html.length) {
    const next = html.indexOf("<", at);
    const text = html.slice(at, next === -1 ? html.length : next);
    const holder = open.at(-1);
    if (holder !== undefined) {
      holder.text += unescaped(text);
    } else if (text.trim() !== "") {
      throw new Error(`a text stands outside the root: ${text.slice(0, 80)}`);
    }
    if (next === -1) {
      break;
    }
    END_TAG.lastIndex = next;
    const end = END_TAG.exec(html);
    if (end !== null) {
      const closed = open.pop();
      if (closed === undefined || closed.name !== end[1]) {
        throw new Error(`</${end[1]}> closes ${closed === undefined ? "nothing" : `<${closed.name}>`} at ${next}`);
      }
      svg -= closed.name === "svg" ? 1 : 0;
      at = END_TAG.lastIndex;
      continue;
    }
    START_TAG.lastIndex = next;
    const start = START_TAG.exec(html);
    if (start === null) {
      throw new Error(`no tag the preview writes stands at ${next}: ${html.slice(next, next + 80)}`);
    }
    at = START_TAG.lastIndex;
    const [, name = "", written = "", itself] = start;
    /** @type {Map<string, string>} */
    const attributes = new Map();
    for (const [, attribute = "", value = ""] of written.matchAll(ATTRIBUTE)) {
      if (attributes.has(attribute)) {
        throw new Error(`<${name}> holds ${attribute} twice at ${next}`);
      }
      attributes.set(attribute, unescaped(value));
    }
    const element = { name, attributes, children: /** @type {PageNode[]} */ ([]), text: "" };
    all.push(element);
    (holder?.children ?? roots).push(element);
    depth = Math.max(depth, open.length + 1);
    if (itself === "/") {
      if (svg === 0) {
        throw new Error(`<${name}/> closes itself outside an SVG at ${next}`);
      }
    } else if (RAW.has(name)) {
      const close = `</${name}>`;
      const stop = html.indexOf(close, at);
      if (stop === -1) {
        throw new Error(`<${name}> is left open`);
      }
      element.text = html.slice(at, stop);
      at = stop + close.length;
    } else if (!VOID.has(name)) {
      open.push(element);
      svg += name === "svg" ? 1 : 0;
    }
  }
  const [root, ...others] = roots;
  if (open.length > 0 || root === undefined || others.length > 0) {
    throw new Error(open.length > 0 ? `<${open.at(-1)?.name}> is left open` : "the page has not one root");
  }
  return { root, all, depth };
}
//endregion

//region A stand-in for a browser
/**
 * A page with its script run, and what the script did. Each value the script writes, and each custom property, stands
 * in its element's attributes too, by its name.
 * @typedef {{
 *   readonly all: readonly PageNode[];
 *   readonly writes: (readonly [string, string, string])[];
 *   readonly work: ("read" | "write")[];
 *   readonly watched: readonly PageNode[];
 *   readonly listeners: ReadonlyMap<string, () => void>;
 *   readonly frames: readonly (() => void)[];
 *   readonly changed: () => void;
 *   readonly frame: () => void;
 * }} StandIn  all, every element of the page; writes, each write as the element's id, or its tag where it has none, the
 *   name and the value, in order, a list a test may empty; work, each measure the script takes and each write, in one
 *   order, a list a test may empty too; watched, the elements the ResizeObserver observes; listeners, by the name of
 *   their event, the checkbox's as "facts change"; frames, the frames asked for and not run; changed tells the
 *   ResizeObserver's callback, and frame runs the frames waiting
 */

// The width of a character of an SVG text, in pixels.
const CHARACTER = 7;

/**
 * Runs a page's own script, its text taken out of the page, against a stand-in of what the script uses of a browser:
 * the page's own elements, with the boxes a test gives them, in a context that holds nothing else but the language. It
 * proves the script's arithmetic and its order of work, not a browser's layout.
 * @param {string} html  a page of the preview
 * @param {(element: PageNode) => Box | undefined} boxOf  an element's box in the window, asked each time the script
 *   measures it; undefined for one that is not laid out
 * @returns {StandIn}
 * @throws {Error} as readHtml, for an element or a selector the stand-in does not know, and whatever the script throws.
 */
export function standIn(html, boxOf) {
  const { all } = readHtml(html);
  /** @type {(readonly [string, string, string])[]} */
  const writes = [];
  /** @type {("read" | "write")[]} */
  const work = [];
  /** @type {PageNode[]} */
  const watched = [];
  /** @type {Map<string, () => void>} */
  const listeners = new Map();
  /** @type {(() => void)[]} */
  const frames = [];
  /** @type {(() => void)[]} */
  const observers = [];

  // One object for each element, the same each time it is asked for, as in a browser.
  /** @type {Map<PageNode, object>} */
  const faces = new Map();
  /** @type {Map<unknown, PageNode>} */
  const nodes = new Map();
  /** @param {PageNode} node @returns {object} */
  const faceOf = (node) => {
    const known = faces.get(node);
    if (known !== undefined) {
      return known;
    }
    const { attributes } = node;
    /** @param {string} name @param {string} value */
    const write = (name, value) => {
      work.push("write");
      writes.push([attributes.get("id") ?? node.name, name, value]);
      if (name === "textContent") {
        node.text = value;
      } else {
        attributes.set(name, value);
      }
    };
    const face = {
      get children() {
        return node.children.map(faceOf);
      },
      style: { setProperty: write },
      get textContent() {
        return node.text;
      },
      set textContent(value) {
        write("textContent", value);
      },
      getAttribute: (/** @type {string} */ name) => attributes.get(name) ?? null,
      hasAttribute: (/** @type {string} */ name) => attributes.has(name),
      setAttribute: write,
      getBoundingClientRect: () => {
        work.push("read");
        const box = boxOf(node) ?? { x: 0, y: 0, w: 0, h: 0 };
        return { left: box.x, top: box.y, width: box.w, height: box.h };
      },
      getClientRects: () => {
        work.push("read");
        return { length: boxOf(node) === undefined ? 0 : 1 };
      },
      getComputedTextLength: () => {
        work.push("read");
        return CHARACTER * node.text.length;
      },
      addEventListener: (/** @type {string} */ type, /** @type {() => void} */ listener) => {
        listeners.set(`${attributes.get("id")} ${type}`, listener);
      },
    };
    faces.set(node, face);
    nodes.set(face, node);
    return face;
  };

  const window = {
    document: {
      getElementById: (/** @type {string} */ id) => {
        const node = all.find(({ attributes }) => attributes.get("id") === id);
        return node === undefined ? null : faceOf(node);
      },
      querySelectorAll: (/** @type {string} */ selector) => {
        // The two forms the script asks by: a tag, or an attribute in square brackets.
        //language=RegExp
        const asked = /^(?:([a-z]+)|\[([a-z-]+)\])$/u.exec(selector);
        if (asked === null) {
          throw new Error(`the stand-in does not know the selector ${selector}`);
        }
        const [, tag, attribute = ""] = asked;
        return all
          .filter(({ name, attributes }) => (tag === undefined ? attributes.has(attribute) : name === tag))
          .map(faceOf);
      },
    },
    requestAnimationFrame: (/** @type {() => void} */ callback) => frames.push(callback),
    ResizeObserver: class {
      /** @param {() => void} callback */
      constructor(callback) {
        observers.push(callback);
      }

      /** @param {unknown} target @param {{ readonly box: string }} options */
      observe(target, { box }) {
        const node = nodes.get(target);
        if (node === undefined || box !== "border-box") {
          throw new Error("the script observes an element of the page by its border box");
        }
        watched.push(node);
      }
    },
    addEventListener: (/** @type {string} */ type, /** @type {() => void} */ listener) => {
      listeners.set(type, listener);
    },
  };
  const script = all.find(({ name }) => name === "script");
  vm.runInNewContext(String(script?.text), window);
  return {
    all,
    writes,
    work,
    watched,
    listeners,
    frames,
    changed: () => observers.forEach((callback) => callback()),
    frame: () => frames.splice(0).forEach((callback) => callback()),
  };
}
//endregion
