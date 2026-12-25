// Holds src/preview/draw.js: the sections of a document in their order, the inspector's entries, the document that
// holds nothing, and what stands too deep, drawn apart with a link each way.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readDocument } from "../../../src/elements/reading.js";
import { drawBody } from "../../../src/preview/draw.js";
import { numberDocument } from "../../../src/preview/numbering.js";

/** @import { Tree } from "../../../src/elements/types.js" */

/**
 * The body of a document of these fields.
 * @param {Record<string, unknown>} [fields]
 * @returns {string}
 */
function body(fields = {}) {
  const document = /** @type {Tree} */ (
    /** @type {unknown} */ ({ schema: "board-elements/1", kind: "work-board", title: "T", ...fields })
  );
  return drawBody(document, numberDocument(document, readDocument(document).placed));
}

/**
 * A Label of a key, as the page writes it.
 * @param {string} key
 * @param {number} id
 * @returns {string}
 */
function label(key, id) {
  return (
    `<div class="el leaf"><div class="box k-label t-neutral" id="e${id}"><bdi>${key}</bdi></div>` +
    `<div class="notes"><span class="fact">Label · key <bdi>${key}</bdi> · tone neutral · live</span></div></div>`
  );
}

/** @param {string} key */
const Label = (key) => ({ kind: "Label", key, text: key });

/**
 * Groups one in another, the last holding one element.
 * @param {number} groups
 * @param {Record<string, unknown>} [held]  a Label unless it is given
 * @returns {Record<string, unknown>}
 */
function chain(groups, held = Label("deep")) {
  let inner = held;
  for (let index = groups; index >= 1; index -= 1) {
    inner = { kind: "Group", key: `g${index}`, children: [inner] };
  }
  return inner;
}

/**
 * The line that stands where an element drawn apart would.
 * @param {number} number
 * @param {string} name
 * @returns {string}
 */
const cut = (number, name) =>
  `<div class="el leaf" id="c${number}"><div class="word"><a href="#e${number}"><bdi>${name}</bdi></a> ` +
  '<span class="said">is drawn apart, below</span></div></div>';

/** @param {number} number @returns {string} */
const back = (number) => `<section><div><a href="#c${number}"><span class="said">Where it stands</span></a></div>`;

describe("src/preview/draw.js", () => {
  it("draws the five sections in their order, whatever the document's own", () => {
    const html = body({
      footer: [Label("foot")],
      legends: [{ kind: "Legend", key: "legend" }],
      inspector: [{ subject: "s" }],
      tabs: [{ kind: "Tab", key: "tab", text: "tab" }],
      header: [Label("one"), Label("two")],
    });
    assert.deepEqual(
      //language=RegExp
      [...html.matchAll(/<h2>([^<]*)<\/h2>/gu)].map((match) => match[1]),
      ["Header", "Tabs", "Inspector", "Legends", "Footer"],
    );
    assert.ok(html.startsWith(`<section><h2>Header</h2>${label("one", 1)}${label("two", 2)}</section><section>`), html);
  });

  it("leaves out a section whose list is absent or empty", () => {
    assert.equal(
      body({ header: [], tabs: [], footer: [Label("foot")] }),
      `<section><h2>Footer</h2>${label("foot", 1)}</section>`,
    );
  });

  it("draws each entry of the inspector, its subject, its heading and its children", () => {
    assert.equal(
      body({ inspector: [{ subject: "a<b", text: "T&", children: [Label("in")] }, { subject: "second" }] }),
      '<section><h2>Inspector</h2><section id="i1"><h3><bdi>a&lt;b</bdi></h3>' +
        `<div class="title"><bdi>T&amp;</bdi></div>${label("in", 1)}</section>` +
        '<section id="i2"><h3><bdi>second</bdi></h3></section></section>',
    );
  });

  it("says that a document holds no element", () => {
    const empty = '<p><span class="said">The document holds no element.</span></p>';
    assert.equal(body(), empty);
    assert.equal(body({ header: [], tabs: [], inspector: [], legends: [], footer: [] }), empty);
  });

  it("draws level 64 in its place", () => {
    const html = body({ header: [chain(63)] });
    assert.ok(html.includes(`<div class="body">${label("deep", 64)}</div>`));
    assert.ok(!html.includes("Drawn apart"));
  });

  it("draws level 65 apart, the two linked to each other", () => {
    const html = body({ header: [chain(64)], footer: [Label("foot")] });
    assert.ok(html.includes(`<div class="body">${cut(65, "deep")}</div>`));
    assert.ok(
      html.endsWith(
        `${label("foot", 66)}</section><section><h2>Drawn apart</h2>${back(65)}` +
          `${label("deep", 65)}</section></section>`,
      ),
    );
  });

  it("draws an Orbit apart as one that stands in no other", () => {
    const inner = { kind: "Orbit", key: "inner", children: [Label("item")] };
    const html = body({ header: [chain(63, { kind: "Orbit", key: "outer", children: [inner] })] });
    // One in its place, at level 64, and the one in it, at level 65, after it.
    for (const id of ["e64", "e65"]) {
      assert.ok(html.includes(`<div class="el box k-orbit t-neutral" id="${id}"><div class="stage" data-orbit="0">`));
    }
    assert.ok(html.indexOf("<h2>Drawn apart</h2>") < html.indexOf('id="e65"'));
  });

  it("draws apart, after it, what is cut a second time", () => {
    const html = body({ header: [chain(128)] });
    const apart = html.slice(html.indexOf("<h2>Drawn apart</h2>"));
    assert.ok(apart.startsWith(`<h2>Drawn apart</h2>${back(65)}<div class="el box k-group t-neutral" id="e65">`));
    assert.ok(apart.includes(cut(129, "deep")));
    assert.ok(apart.endsWith(`</div></section>${back(129)}${label("deep", 129)}</section></section>`));
    assert.equal(html.split('id="c').length, 3);
  });
});
