// Holds src/preview/connectors.js: the markup of an Arrow and of a Tracer, the lanes between one pair of ends, the rows
// of the Tracers at one end, and what gives no connector.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readDocument } from "../../../src/elements/reading.js";
import { connectorsHtml } from "../../../src/preview/connectors.js";
import { numberDocument } from "../../../src/preview/numbering.js";

/** @import { Tree } from "../../../src/elements/types.js" */

/**
 * The connectors of a document whose header holds these elements, one text each.
 * @param {readonly unknown[]} header
 * @returns {readonly string[]}
 */
function wires(header) {
  const document = /** @type {Tree} */ (
    /** @type {unknown} */ ({ schema: "board-elements/1", kind: "work-board", title: "T", header })
  );
  const { placed } = readDocument(document);
  const html = connectorsHtml(placed, numberDocument(document, placed));
  const [start, end] = ['<svg id="wires" aria-hidden="true">', "</svg>"];
  assert.ok(html.startsWith(start) && html.endsWith(end), html);
  //language=RegExp
  return html.slice(start.length, -end.length).match(/<g .*?<\/g>/gu) ?? [];
}

/** @param {string} key @param {readonly unknown[]} marks @param {Record<string, unknown>} [fields] */
const chip = (key, marks, fields = {}) => ({ kind: "Chip", key, text: key, marks, ...fields });

/** @param {readonly string[]} found @returns {readonly (string | undefined)[]} */
//language=RegExp
const lanes = (found) => found.map((wire) => /data-lane="(\d+)"/u.exec(wire)?.[1]);

describe("src/preview/connectors.js", () => {
  it("writes an Arrow in its tone, its element's or, where the page does not know it, its element's", () => {
    const head = '<path class="line"/><path class="head"/></g>';
    assert.deepEqual(
      wires([
        chip("a", [{ kind: "Arrow", to: "b", tone: "accent" }]),
        chip("b", [{ kind: "Arrow", to: "c" }], { tone: "good" }),
        chip("c", [{ kind: "Arrow", to: "c", tone: "sunset" }], { tone: "odd" }),
      ]),
      [
        `<g class="wire t-accent" data-from="e1" data-to="e2" data-lane="0">${head}`,
        `<g class="wire t-good" data-from="e2" data-to="e3" data-lane="0">${head}`,
        `<g class="wire t-neutral" data-from="e3" data-to="e3" data-lane="0">${head}`,
      ],
    );
  });

  it("writes a Tracer with its text, shortened and in isolates, in a row of its own at its end", () => {
    const parts = [{ key: "p", value: 1 }];
    const tracer = (/** @type {string} */ text) => ({ kind: "Tracer", to: "p", text });
    assert.deepEqual(
      wires([
        { kind: "Bar", key: "bar", parts },
        chip("a", [tracer("3 < 4\u202E"), tracer("x".repeat(70))]),
        chip("b", [tracer("b"), { kind: "Tracer", to: "a", text: "c" }]),
      ]),
      [
        '<g class="wire t-neutral" data-from="e3" data-to="e2" data-lane="0" data-text data-row="0">' +
          '<path class="line"/><text>\u20683 &lt; 4[U+202E]\u2069</text></g>',
        '<g class="wire t-neutral" data-from="e3" data-to="e2" data-lane="1" data-text data-row="1">' +
          `<path class="line"/><text>\u2068${"x".repeat(59)}…\u2069</text></g>`,
        '<g class="wire t-neutral" data-from="e4" data-to="e2" data-lane="0" data-text data-row="2">' +
          '<path class="line"/><text>\u2068b\u2069</text></g>',
        '<g class="wire t-neutral" data-from="e4" data-to="e3" data-lane="0" data-text data-row="0">' +
          '<path class="line"/><text>\u2068c\u2069</text></g>',
      ],
    );
  });

  it("counts the lanes of one pair of ends either way round, to 4 and no higher", () => {
    const to = (/** @type {string} */ key) => ({ kind: "Arrow", to: key });
    assert.deepEqual(lanes(wires([chip("a", [to("b"), to("b")]), chip("b", [to("a")])])), ["0", "1", "2"]);
    assert.deepEqual(
      lanes(wires([chip("a", Array.from({ length: 7 }, () => to("b"))), chip("b", [])])),
      ["0", "1", "2", "3", "4", "4", "4"],
    );
  });

  it("writes nothing for another mark, one it does not know, or the marks of an element of an unknown kind", () => {
    assert.deepEqual(
      wires([
        chip("a", [{ kind: "Ring" }, { kind: "Halo", to: "a" }]),
        { kind: "Gauge", key: "gauge", marks: [{ kind: "Arrow", to: "nothing" }] },
      ]),
      [],
    );
    assert.deepEqual(wires([]), []);
  });
});
