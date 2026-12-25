// Holds src/preview/page.js beyond its functions: documents of great size and depth are written in seconds, nested no
// deeper than a browser draws; no string of a document becomes a tag or an attribute of the page; and the page can be
// read by a reader's software and by eye, its words in contrast to all they stand on.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACTION_KINDS, ELEMENT_KINDS, MARK_KINDS } from "../../../src/elements/names.js";
import { TONE_COLOURS } from "../../../src/preview/palette.js";
import { previewPage } from "../../../src/preview/page.js";
import { STYLE } from "../../../src/preview/style.js";
import { drawnDocuments, readHtml } from "../../gating/preview/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */
/** @import { PageNode } from "../../gating/preview/support.js" */

/**
 * A document whose header holds these elements.
 * @param {readonly unknown[]} header
 * @returns {Tree}
 */
function board(header) {
  return /** @type {Tree} */ (
    /** @type {unknown} */ ({ schema: "board-elements/1", kind: "work-board", title: "Large", header })
  );
}

/**
 * Elements of a kind one in another.
 * @param {string} kind
 * @param {number} count
 * @returns {Record<string, unknown>}
 */
function chain(kind, count) {
  /** @type {Record<string, unknown>} */
  let inner = { kind: "Label", key: "deep", text: "deep" };
  for (let index = 0; index < count; index += 1) {
    inner = { kind, key: `k${index}`, children: [inner] };
  }
  return inner;
}

/**
 * A list of a length, each entry made from its index.
 * @template T
 * @param {number} length
 * @param {(index: number) => T} make
 * @returns {readonly T[]}
 */
const many = (length, make) => Array.from({ length }, (_, index) => make(index));

describe("src/preview/page.js, size and depth", () => {
  // Far above what each takes, seconds together, on the slowest machine that runs it.
  const LIMIT = 60_000;

  for (const kind of ["Group", "Orbit"]) {
    it(`writes 100,000 ${kind}s one in another, its tags at most 512 deep`, { timeout: LIMIT }, () => {
      const html = previewPage(board([chain(kind, 100_000)]));
      const { depth } = readHtml(html);
      assert.ok(depth > 64 && depth <= 512, `the tags stand ${depth} deep`);
      assert.ok(html.includes("<bdi>deep</bdi>"));
    });
  }

  it("writes 100,000 Cards with 5,000 Arrows", { timeout: LIMIT }, () => {
    const html = previewPage(
      board(
        many(100_000, (index) => ({
          kind: "Card",
          key: `card-${index}`,
          text: `Card ${index}`,
          ...(index % 20 === 0 ? { marks: [{ kind: "Arrow", to: `card-${99_999 - index}` }] } : {}),
        })),
      ),
    );
    assert.equal(html.split('<g class="wire').length - 1, 5_000);
  });

  const COUNT = 200_000;
  const chip = (/** @type {number} */ index) => ({ kind: "Chip", key: `c${index}`, text: "x" });
  /** @type {readonly (readonly [string, unknown, string])[]} */
  const lists = [
    ["parts", { kind: "Bar", key: "k", parts: many(COUNT, (index) => ({ key: `p${index}`, value: index })) }, "entry"],
    ["points", { kind: "Line", key: "k", points: many(COUNT, (x) => ({ x, y: x % 7 })), curved: true }, ""],
    ["points in reach", { kind: "Line", key: "k", points: many(COUNT, (x) => ({ x: x % 99, y: 0 })) }, ""],
    [
      "slots",
      { kind: "SlotBar", key: "k", max: COUNT, slots: many(COUNT, (index) => ({ key: `s${index}` })) },
      "entry",
    ],
    ["steps", { kind: "StepBar", key: "k", steps: many(COUNT, (index) => ({ key: `t${index}` })) }, "step s-todo"],
    ["tracks", { kind: "Orbit", key: "k", children: many(COUNT, chip) }, "track t-neutral"],
    [
      "children of a canvas",
      {
        kind: "Group",
        key: "k",
        place: { kind: "canvas", width: 10, height: 10 },
        children: many(COUNT, (index) => ({ ...chip(index), at: { x: index % 9, y: 1 } })),
      },
      "at",
    ],
    ["marks", { ...chip(0), marks: many(COUNT, () => ({ kind: "Ring" })) }, "mark ring t-neutral"],
    [
      "selection keys",
      { ...chip(0), action: { kind: "select", keys: many(COUNT, (index) => `subject ${index}`) } },
      "",
    ],
  ];
  for (const [what, element, named] of lists) {
    it(`writes a list of 200,000 ${what}`, { timeout: LIMIT }, () => {
      const html = previewPage(board([element]));
      assert.ok(html.endsWith("</html>\n"));
      if (named !== "") {
        assert.equal(html.split(`class="${named}"`).length - 1, COUNT);
      }
    });
  }
});

describe("src/preview/page.js, safety", () => {
  // The fields whose strings are the document's own to choose, and those that name a key of it.
  const FREE = new Set(["title", "text", "figure", "glyph", "subject", "keys", "key", "to", "target", "href", "path"]);
  // A control character, a right-to-left override and the end of an isolate, which the page marks: both pages hold
  // them, at the same places.
  const UNSHOWN = "\u0007\u202E\u2069";
  // A tag, a quote and an attribute, the ends of a script and of a style, a comment and an entity, no white space among
  // them, since a key takes none.
  const HOSTILE = `<img/src="x"onerror='alert(1)'></script></style><!--&amp;&#60;`;

  /**
   * A copy of a value with every free string made anew.
   * @param {unknown} value
   * @param {(text: string, field: string) => string} make
   * @param {string} [field]
   * @returns {unknown}
   */
  function dressed(value, make, field = "") {
    if (typeof value === "string") {
      return FREE.has(field) ? make(value, field) : value;
    }
    if (Array.isArray(value)) {
      return value.map((entry) => dressed(entry, make, field));
    }
    return typeof value === "object" && value !== null
      ? Object.fromEntries(Object.entries(value).map(([name, entry]) => [name, dressed(entry, make, name)]))
      : value;
  }

  /**
   * One document of all the contract's valid ones and the browser checks', and of elements with names the page does
   * not know, a tone wherever a kind takes one among them, each string with a text in it.
   * @param {string} text
   * @returns {Tree}
   */
  function whole(text) {
    const tone = `sunset${text}`;
    const marks = [{ kind: "Ring", tone }, { kind: "Arrow", to: "bar", tone }];
    const later = {
      header: [
        { kind: `Gauge${text}`, key: "later" },
        { kind: "Chip", key: "named", text: "x", tone, state: `archived${text}`, marks },
        { kind: "Bar", key: "bar", tone, parts: [{ key: "part", value: 1, tone }] },
        { kind: "SlotBar", key: "slots", tone, max: 1, slots: [{ key: "slot", tone }] },
        { kind: "StatBar", key: "stat", tone, value: 1, total: 2 },
        { kind: "DualStatePill", key: "pill", tone, first: { text: "x", tone }, second: { text: "x" } },
      ],
    };
    const documents = [
      ...drawnDocuments.filter(({ name }) => !name.startsWith("newer/")).map(({ document }) => document),
      later,
    ].map((document, index) =>
      dressed(document, (own, field) =>
        field === "href" ? `${own}/${text}${index}` : `${UNSHOWN}${text}${index}${own}`,
      ),
    );
    const lists = ["header", "tabs", "inspector", "legends", "footer"].map((name) => [
      name,
      documents.flatMap((document) => /** @type {Record<string, unknown>} */ (document)[name] ?? []),
    ]);
    return /** @type {Tree} */ (
      /** @type {unknown} */ ({
        schema: "board-elements/1",
        kind: `board${text}`,
        title: `${UNSHOWN}${text}`,
        ...Object.fromEntries(lists),
      })
    );
  }

  it("makes no tag and no attribute of any string of a document of every kind, mark and action", () => {
    const hostile = whole(HOSTILE);
    //language=RegExp
    const kinds = new Set(JSON.stringify(hostile).match(/(?<="kind":")[A-Za-z]+(?=")/gu));
    assert.deepEqual([...ELEMENT_KINDS, ...MARK_KINDS, ...ACTION_KINDS].filter((kind) => !kinds.has(kind)), []);

    /** @param {Tree} document */
    const tagsOf = (document) =>
      readHtml(previewPage(document)).all.map(({ name, attributes }) => [name, ...attributes.keys()].join(" "));
    const tags = tagsOf(hostile);
    assert.ok(tags.length > 500);
    assert.deepEqual(tags, tagsOf(whole("")));
    assert.ok(tags.includes("a href rel"), "a hostile address is linked");
    const html = previewPage(hostile);
    assert.ok(!html.includes("\u0007") && !html.includes("\u202E"));
    // The page isolates its title and a Tracer's text itself; outside those pairs no end of an isolate is left.
    //language=RegExp
    const isolates = /\u2068[^\u2069]*\u2069/gu;
    assert.ok(!html.replace(isolates, "").includes("\u2069"));
  });
});

describe("src/preview/page.js, accessibility", () => {
  const pages = drawnDocuments.map(({ name, document }) => ({ name, document, ...readHtml(previewPage(document)) }));

  it("names its language and its title, labels its checkbox and steps its headings by one", () => {
    for (const { name, document, root, all } of pages) {
      assert.equal(root.attributes.get("lang"), "en", name);
      const title = all.find((node) => node.name === "title");
      assert.equal(title?.text, `\u2068${document.title}\u2069: preview`, name);
      //language=RegExp
      const heads = all.filter((node) => /^h[1-6]$/u.test(node.name));
      const firsts = heads.filter((node) => node.name === "h1");
      assert.deepEqual(firsts.map(({ children }) => children.map(({ text }) => text)), [[document.title]], name);
      assert.equal(heads[0]?.name, "h1", name);
      heads.slice(1).forEach((node, index) => {
        assert.ok(Number(node.name[1]) <= Number(heads[index]?.name[1]) + 1, `${name}: ${node.name} follows its own`);
      });
      const boxes = all.filter((node) => node.name === "input");
      assert.equal(boxes.length, 1, name);
      const label = all.find((node) => node.attributes.get("for") === boxes[0]?.attributes.get("id"));
      assert.ok(label !== undefined && label.name === "label" && label.text !== "", name);
    }
  });

  it("hides every SVG from a reader's software, and says every connector in words at its element", () => {
    let connectors = 0;
    for (const { name, all } of pages) {
      assert.ok(
        all.every((node) => node.name !== "svg" || node.attributes.get("aria-hidden") === "true"),
        name,
      );
      /** @type {Map<PageNode, PageNode>} */
      const parents = new Map(all.flatMap((node) => node.children.map((child) => [child, node])));
      /**
       * The notes an element shows: those directly in it or in its lead.
       * @param {PageNode} node
       * @returns {readonly PageNode[]}
       */
      const notesOf = (node) =>
        node.children.flatMap((child) => {
          const kind = child.attributes.get("class");
          return kind === "notes" ? [child] : kind === "lead" ? notesOf(child) : [];
        });
      for (const wire of all.filter(({ attributes }) => attributes.has("data-from"))) {
        connectors += 1;
        const own = all.find(({ attributes }) => attributes.get("id") === wire.attributes.get("data-from"));
        assert.ok(own);
        // A leaf's notes stand beside its box, and a track's beside its Orbit's stage.
        const above = parents.get(own);
        const beyond = above && parents.get(above);
        const holder = [own, above, beyond].find((node) => node !== undefined && notesOf(node).length > 0);
        assert.ok(holder);
        const links = notesOf(holder)
          .flatMap(({ children }) => children.filter(({ attributes }) => attributes.get("class") === "word"))
          .filter(({ text }) => /Arrow to|drawn from/u.test(text))
          .flatMap(({ children }) => children.map(({ attributes }) => attributes.get("href")));
        assert.ok(links.includes(`#${wire.attributes.get("data-to")}`), `${name}: ${own.attributes.get("id")}`);
      }
    }
    assert.ok(connectors > 5);
  });

  it("sets its words 4.5:1 or more against all they stand on, for every tone in both themes", () => {
    /** @typedef {readonly [number, number, number]} Colour  red, green and blue, 0 to 255 */
    /** @param {string} hex @returns {Colour} */
    const colourOf = (hex) => {
      const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
      return [red, green, blue];
    };
    /** @param {Colour} over @param {Colour} under @param {number} share @returns {Colour} */
    const mixed = (over, under, share) => {
      const part = (/** @type {0 | 1 | 2} */ at) => over[at] * share + under[at] * (1 - share);
      return [part(0), part(1), part(2)];
    };
    // Relative luminance and contrast, as WCAG 2.2 defines them.
    /** @param {Colour} colour @returns {number} */
    const luminance = (colour) => {
      const [red = 0, green = 0, blue = 0] = colour.map((value) => {
        const share = value / 255;
        return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    };
    /** @param {Colour} one @param {Colour} other @returns {number} */
    const contrast = (one, other) => {
      const [light = 0, dark = 0] = [luminance(one), luminance(other)].sort((first, second) => second - first);
      return (light + 0.05) / (dark + 0.05);
    };

    // The shares are the stylesheet's own: every tint of a tone, a step's apart, and the fill at its strongest.
    //language=RegExp
    const tints = [...STYLE.matchAll(/^(.*)color-mix\(in srgb, var\(--tone\) ([\d.]+)%/gmu)].map((match) => ({
      step: match[1]?.startsWith(".s-") === true,
      share: Number(match[2]) / 100,
    }));
    const strongest = (/** @type {boolean} */ step) =>
      Math.max(...tints.filter((tint) => tint.step === step).map(({ share }) => share));
    const [box, step] = [strongest(false), strongest(true)];
    assert.ok(box > 0 && box < 1 && step > 0 && step < 1, "the stylesheet tints a box and a step");
    const fades = [
      //language=RegExp
      /@keyframes tint \{(.*)\}/u.exec(STYLE)?.[1] ?? "",
      //language=RegExp
      /\.fill\.pulse \{([^}]*)\}/u.exec(STYLE)?.[1] ?? "",
    ];
    //language=RegExp
    const opacities = fades.map((rule) => [...rule.matchAll(/opacity: ([\d.]+)/gu)].map((match) => Number(match[1])));
    assert.ok(opacities.every((list) => list.length > 0), "the stylesheet fades a fill");
    const fill = Math.max(...opacities.flat());

    for (const theme of /** @type {const} */ (["light", "dark"])) {
      const colours = new Map(TONE_COLOURS.map((tone) => [tone.name, colourOf(tone[theme])]));
      const named = (/** @type {"plain" | "surface" | "background"} */ name) =>
        /** @type {Colour} */ (colours.get(name));
      const [ink, surface, ground] = [named("plain"), named("surface"), named("background")];
      const hold = (/** @type {Colour} */ under, /** @type {string} */ what) => {
        const found = contrast(ink, under);
        assert.ok(found >= 4.5, `${theme}: the ink over ${what} is ${found.toFixed(2)}:1`);
      };
      hold(surface, "the surface");
      hold(ground, "the background");
      for (const [name, tone] of colours) {
        hold(mixed(tone, surface, step), `a done step in ${name}`);
        const tint = mixed(tone, surface, box);
        for (const [other, over] of colours) {
          hold(mixed(over, tint, fill), `a fill in ${other} on a tint in ${name}`);
          hold(mixed(over, surface, fill), `a fill in ${other} on the surface`);
          hold(mixed(over, ground, fill), `a fill in ${other} on the background`);
        }
      }
    }
  });
});
