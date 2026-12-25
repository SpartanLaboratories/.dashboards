// Holds src/preview/page.js to what the page promises, over every valid and every newer document of the contract and
// the document of the browser checks: it reads whole, its links meet, it shows every string, it reads a newer document
// by the contract's rule for versions, and it needs and fetches nothing.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { describe, it } from "node:test";
import { PAGE_START, previewPage } from "../../../src/preview/page.js";
import { scriptText } from "../../../src/preview/script.js";
import { STYLE } from "../../../src/preview/style.js";
import { textHtml } from "../../../src/preview/text.js";
import { listJson } from "../contract/support.js";
import { drawnDocuments, readHtml } from "./support.js";

const PAGES = drawnDocuments.map(({ name, document }) => {
  const html = previewPage(document);
  return { name, document, html, ...readHtml(html) };
});
const NEWER = "newer/";

// The fields whose strings the page shows by what they mean and not as they are.
const NAMED = new Set(["schema", "kind", "tone", "state", "role", "corners", "heads", "status", "to", "target"]);

/**
 * Every string of a document that its page shows as it is, with the field it stands in.
 * @param {unknown} value
 * @param {string} [field]
 * @returns {readonly { readonly field: string; readonly text: string }[]}
 */
function stringsOf(value, field = "") {
  if (typeof value === "string") {
    return NAMED.has(field) ? [] : [{ field, text: value }];
  }
  if (Array.isArray(value)) {
    return value.flatMap((entry) => stringsOf(entry, field));
  }
  return typeof value === "object" && value !== null
    ? Object.entries(value).flatMap(([name, entry]) => stringsOf(entry, name))
    : [];
}

/**
 * The page of a changed copy of a newer document.
 * @param {string} name
 * @param {(document: any) => void} change
 * @returns {string}
 */
function changedPage(name, change) {
  const document = structuredClone(pageOf(name).document);
  change(document);
  return previewPage(document);
}

/**
 * The page of a newer document.
 * @param {string} name
 */
function pageOf(name) {
  const page = PAGES.find((one) => one.name === `${NEWER}${name}`);
  assert.ok(page, name);
  return page;
}

const later = (/** @type {string} */ name, /** @type {string} */ drawn) =>
  `<bdi>${name}</bdi>, a name this page does not know, drawn as ${drawn}`;

// What the page of each newer document shows: what its main element holds and does not hold, and the same document
// without what is newer, where the two pages are one.
/** @type {readonly (readonly [string, {
 *   readonly holds?: readonly string[];
 *   readonly lacks?: readonly string[];
 *   readonly without?: (document: any) => void;
 * }])[]} */
const NEWER_PAGES = [
  [
    "unknown-kind.json",
    {
      holds: [
        "This part could not be drawn from the board&#39;s data; the rest of the board is unaffected.",
        "<bdi>Gauge</bdi> · key <bdi>header-gauge</bdi>",
        'Arrow to <a href="#e1"><bdi>Gauge header-gauge</bdi></a>',
      ],
      lacks: ["gauge-needle", "gauge-details", "Details"],
    },
  ],
  ["unknown-element-field.json", { holds: ["<bdi>Summary</bdi>"], lacks: ["strong"] }],
  [
    "unknown-top-field.json",
    { holds: ["The document holds no element."], without: (document) => delete document.theme },
  ],
  ["unknown-mark.json", { without: (document) => delete document.header[0].marks }],
  ["unknown-action.json", { without: (document) => delete document.header[0].action }],
  [
    "unknown-placement.json",
    {
      without: (document) => {
        const group = document.tabs[0].children[0];
        delete group.place;
        delete group.children[0].at;
        delete group.children[0].size;
      },
    },
  ],
  ["unknown-tone.json", { holds: ['class="box k-chip t-neutral"', `tone ${later("sunset", "neutral")}`] }],
  ["unknown-text-role.json", { holds: ['class="box k-text r-body t-neutral"', `role ${later("display", "body")}`] }],
  ["unknown-state.json", { holds: [later("archived", "live")], lacks: ["planned"] }],
  [
    "unknown-named-value.json",
    { holds: ['class="box k-box c-square t-neutral"', `corners ${later("bevelled", "square")}`] },
  ],
  ["unknown-board-kind.json", { holds: ["The document holds no element."] }],
];

// What each page says of itself above the drawing, and beside its checkbox.
const NOTICE =
  "A preview of a board's data: each element drawn by its kind alone, and all of it at once. It is no board and not " +
  "how the boards look; only its links and the checkbox below work.";
const LABEL = "Show the kind, key, tone, state and subject of every element";

// What a page begins with, line by line: a page written by any version is known by these bytes.
const START = [
  "<!doctype html>",
  '<html lang="en">',
  "<head>",
  '<meta charset="utf-8">',
  '<meta name="generator" content="dashboards preview">',
  "",
].join("\n");

describe("src/preview/page.js", () => {
  it("begins with its start, ends with its root, holds no carriage return and reads whole", () => {
    assert.equal(PAGE_START, START);
    for (const { name, html, root } of PAGES) {
      assert.ok(html.startsWith(PAGE_START), name);
      assert.ok(html.endsWith("</html>\n"), name);
      assert.ok(!html.includes("\r"), name);
      assert.deepEqual([root.name, root.children.map((child) => child.name)], ["html", ["head", "body"]], name);
    }
  });

  it("gives each id once, and links and joins only ids it gives", () => {
    for (const { name, all } of PAGES) {
      const ids = all.flatMap(({ attributes }) => attributes.get("id") ?? []);
      assert.equal(new Set(ids).size, ids.length, name);
      const ends = all.flatMap(({ attributes }) => [
        ...(attributes.get("href")?.startsWith("#") ? [attributes.get("href")?.slice(1)] : []),
        ...["data-from", "data-to", "for"].flatMap((attribute) => attributes.get(attribute) ?? []),
      ]);
      assert.deepEqual(ends.filter((end) => !ids.includes(String(end))), [], name);
    }
  });

  it("shows every string of a valid document", () => {
    for (const { name, document, html } of PAGES.filter((page) => !page.name.startsWith(NEWER))) {
      const strings = stringsOf(document);
      assert.ok(strings.length > 0, name);
      for (const { field, text } of strings) {
        const shown = field === "time" ? `<time datetime="${text}"` : textHtml(text);
        assert.ok(html.includes(shown), `${name} shows ${field} ${text}`);
      }
    }
  });

  it("draws each newer document by the contract's rule for versions", () => {
    assert.deepEqual(NEWER_PAGES.map(([name]) => name).toSorted(), listJson("fixtures/board-elements/newer"));
    for (const [name, { holds = [], lacks = [], without }] of NEWER_PAGES) {
      const { html } = pageOf(name);
      const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
      assert.deepEqual(holds.filter((text) => !main.includes(text)), [], `${name} holds`);
      assert.deepEqual(lacks.filter((text) => main.includes(text)), [], `${name} lacks`);
      if (without !== undefined) {
        assert.equal(html, changedPage(name, without), `${name}, without what is newer`);
      }
    }
    assert.ok(pageOf("unknown-board-kind.json").html.includes("Kind of board: <bdi>system-board</bdi>"));
  });

  it("runs one script, by its hash, fetches nothing, and leaves by the document's own links alone", () => {
    let links = 0;
    for (const { name, document, all } of PAGES) {
      const scripts = all.filter((element) => element.name === "script");
      assert.deepEqual(scripts.map(({ text }) => text), [scriptText()], name);
      const hash = createHash("sha256").update(String(scripts[0]?.text), "utf8").digest("base64");
      const policy = all.find(({ attributes }) => attributes.get("http-equiv") === "Content-Security-Policy");
      assert.equal(
        policy?.attributes.get("content"),
        `default-src 'none'; script-src 'sha256-${hash}'; style-src 'unsafe-inline'; base-uri 'none'; ` +
          "form-action 'none'",
        name,
      );
      const own = new Set(stringsOf(document).flatMap(({ field, text }) => (field === "href" ? [text] : [])));
      for (const { name: tag, attributes } of all) {
        assert.ok(!["link", "img", "iframe", "object"].includes(tag), `${name} holds ${tag}`);
        const names = [...attributes.keys()];
        //language=RegExp
        assert.deepEqual(names.filter((attribute) => /^(?:src|on.*)$/iu.test(attribute)), [], name);
        const href = attributes.get("href");
        if (href !== undefined && !href.startsWith("#")) {
          links += 1;
          assert.deepEqual([tag, attributes.get("rel"), own.has(href)], ["a", "noreferrer", true], `${name}: ${href}`);
        }
      }
    }
    assert.ok(links > 0);
  });

  it("states its policy before its first style and script, and asks for no address of a link ahead", () => {
    for (const { name, root, all } of PAGES) {
      const head = root.children[0]?.children ?? [];
      const metaOf = (/** @type {string} */ header) =>
        head.filter(({ name: tag, attributes }) => tag === "meta" && attributes.get("http-equiv") === header);
      const [policy, ...others] = metaOf("Content-Security-Policy");
      assert.ok(policy !== undefined && others.length === 0, name);
      const first = all.findIndex((element) => element.name === "style" || element.name === "script");
      assert.ok(all.indexOf(policy) < first, name);
      const ahead = metaOf("x-dns-prefetch-control").map(({ attributes }) => attributes.get("content"));
      assert.deepEqual(ahead, ["off"], name);
    }
  });

  it("holds the checkbox before the sheet, side by side, as the rules that show the facts ask", () => {
    for (const { name, root } of PAGES) {
      const ids = (root.children[1]?.children ?? []).map(({ attributes }) => attributes.get("id"));
      assert.deepEqual(ids.filter((id) => id !== undefined), ["facts", "sheet"], name);
    }
  });

  it("holds only measures in its style attributes", () => {
    // One or more declarations of a custom property or of a place or a size, each a number, in pixels, in percent or
    // with no unit.
    //language=RegExp
    const measures = /^(?:(?:--[a-z]+|width|height|left|top):-?[\d.]+(?:px|%)?;?)+$/u;
    for (const { name, all } of PAGES) {
      for (const { attributes } of all) {
        const style = attributes.get("style");
        assert.ok(style === undefined || measures.test(style), `${name}: ${style}`);
      }
    }
  });

  it("names an outline of the script's own where a drawing does not fill its box, with numbers alone beside it", () => {
    // An ellipse, a pill, a chevron, or a Line by two of its points.
    //language=RegExp
    const outlines = /^(?:round|pill|step|line(?: \d+){4})$/u;
    /** @type {Set<string | undefined>} */
    const found = new Set();
    for (const { name, all } of PAGES) {
      for (const { attributes } of all) {
        const outline = attributes.get("data-outline");
        assert.ok(outline === undefined || (outlines.test(outline) && attributes.has("id")), `${name}: ${outline}`);
        found.add(outline?.split(" ")[0]);
      }
    }
    assert.deepEqual([...found].sort(), ["line", "pill", "round", "step", undefined]);
  });

  it("holds its stylesheet once and whole, in the head, and its script after everything the script reads", () => {
    for (const { name, root, all } of PAGES) {
      const [head, body] = root.children;
      const styles = all.filter((element) => element.name === "style");
      assert.deepEqual(styles.map(({ text }) => text), [`\n${STYLE}`], name);
      assert.ok(styles.every((style) => head?.children.includes(style)), name);
      assert.equal(body?.children.at(-1)?.name, "script", name);
    }
  });

  it("says that it is no board, names its checkbox, and is laid out at the width of the screen it is on", () => {
    for (const { name, root } of PAGES) {
      const [head, body] = root.children;
      const viewport = head?.children.find(({ attributes }) => attributes.get("name") === "viewport");
      assert.equal(viewport?.attributes.get("content"), "width=device-width, initial-scale=1", name);
      const [notice] = body?.children[0]?.children ?? [];
      assert.deepEqual([notice?.name, notice?.text], ["p", NOTICE], name);
      const label = body?.children.find(({ attributes }) => attributes.get("for") === "facts");
      assert.equal(label?.text, LABEL, name);
    }
  });
});
