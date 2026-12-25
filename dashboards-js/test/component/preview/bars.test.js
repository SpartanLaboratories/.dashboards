// Holds src/preview/bars.js: the shares and the durations by their values, and the exact markup of each bar.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { durationText, partsBar, sharesOf, slotBar, statBar, stepBar } from "../../../src/preview/bars.js";

/** @import { BarElement, SlotBarElement, StepBarElement } from "../../../src/elements/types.js" */

const numbering = Object.freeze({
  ids: new Map(["bar", "one", "two", "three"].map((key, index) => [key, `e${index + 1}`])),
  names: new Map(),
  entries: new Map(),
});
const place = Object.freeze({ numbering, level: 1, orbits: 0 });

/**
 * The opening of a bar's box, to the end of its notes.
 * @param {string} kind
 * @param {string} tone
 * @returns {string}
 */
function opening(kind, tone = "neutral") {
  const classes = tone === "neutral" ? "t-neutral" : `t-${tone} toned`;
  return (
    `<div class="el box k-${kind.toLowerCase()} ${classes}" id="e1">` +
    `<div class="notes"><span class="fact">${kind} · key <bdi>bar</bdi> · tone ${tone} · live</span></div>`
  );
}

/**
 * An entry of a bar.
 * @param {string} tone
 * @param {string} words
 * @param {string} key
 * @param {string} [name]  the tone as the facts say it
 * @returns {string}
 */
function entry(tone, words, key, name = tone) {
  return (
    `<div class="entry"><span class="swatch t-${tone}"></span> ${words} ` +
    `<span class="fact">key <bdi>${key}</bdi> · tone ${name}</span></div>`
  );
}

const CHEVRON =
  '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
  '<path d="M0 0H90L100 50L90 100H0L10 50Z"/></svg>';

describe("src/preview/bars.js", () => {
  it("gives each value its share of the total, finite for values near the largest a number holds", () => {
    /** @type {readonly (readonly [readonly number[], readonly number[]])[]} */
    const table = [
      [[1, 3], [25, 75]],
      [[0, 0], [0, 0]],
      [[1.7e308, 1.7e308], [50, 50]],
      [[0, 5], [0, 100]],
    ];
    for (const [values, shares] of table) {
      assert.deepEqual(sharesOf(values), shares);
    }
  });

  it("writes a duration as its hours, minutes and seconds over 0", () => {
    /** @type {readonly (readonly [number, string])[]} */
    const table = [
      [0, "0 s"],
      [59, "59 s"],
      [60, "1 min"],
      [3600, "1 h"],
      [5400, "1 h 30 min"],
      [3661, "1 h 1 min 1 s"],
      [90000, "25 h"],
    ];
    for (const [seconds, text] of table) {
      assert.equal(durationText(seconds), text);
    }
  });

  it("draws a Bar's parts at their shares, each in its own tone, else the bar's", () => {
    const bar = /** @type {BarElement} */ (
      /** @type {unknown} */ ({
        kind: "Bar",
        key: "bar",
        tone: "good",
        parts: [
          { key: "one", value: 1, text: "a<b" },
          { key: "two", value: 2, tone: "accent" },
          { key: "three", value: 0, tone: "sunset" },
        ],
      })
    );
    assert.equal(
      partsBar(bar, place).join(""),
      `${opening("Bar", "good")}<div class="strip">` +
        '<div class="part t-good" id="e2" style="width:33.3333%"></div>' +
        '<div class="part t-accent" id="e3" style="width:66.6667%"></div>' +
        '<div class="part t-good" id="e4" style="width:0%"></div></div><div class="entries">' +
        entry("good", "<bdi>a&lt;b</bdi> 1", "one") +
        entry("accent", "2", "two") +
        entry("good", "0", "three", "<bdi>sunset</bdi>, a name this page does not know, drawn as good") +
        "</div></div>",
    );
  });

  it("adds the share to the entries of a ShareBar and a Timeline, whose values are durations", () => {
    const parts = [{ key: "one", value: 5400, text: "x" }, { key: "two", value: 10800 }];
    const strip =
      '<div class="strip"><div class="part t-neutral" id="e2" style="width:33.3333%"></div>' +
      '<div class="part t-neutral" id="e3" style="width:66.6667%"></div></div>';
    assert.equal(
      partsBar({ kind: "ShareBar", key: "bar", parts }, place).join(""),
      `${opening("ShareBar")}${strip}<div class="entries">${entry("neutral", "<bdi>x</bdi> 5400 (33.3 %)", "one")}` +
        `${entry("neutral", "10800 (66.7 %)", "two")}</div></div>`,
    );
    assert.equal(
      partsBar({ kind: "Timeline", key: "bar", parts }, place).join(""),
      `${opening("Timeline")}${strip}<div class="entries">` +
        `${entry("neutral", "<bdi>x</bdi> 1 h 30 min (33.3 %)", "one")}` +
        `${entry("neutral", "3 h (66.7 %)", "two")}</div></div>`,
    );
  });

  it("draws a SlotBar's slots and its empty ones, 100 of those at most", () => {
    const slots = /** @type {SlotBarElement} */ ({
      kind: "SlotBar",
      key: "bar",
      max: 4,
      slots: [{ key: "one", text: "passed", tone: "good" }, { key: "two" }],
    });
    const none = '<div class="part none"></div>';
    assert.equal(
      slotBar(slots, place).join(""),
      `${opening("SlotBar")}<div class="strip slots"><div class="part t-good" id="e2"></div>` +
        `<div class="part t-neutral" id="e3"></div>${none}${none}</div>` +
        '<div><span class="said">2 of 4</span></div><div class="entries">' +
        `${entry("good", "<bdi>passed</bdi>", "one")}${entry("neutral", "slot 2", "two")}</div></div>`,
    );
    assert.equal(
      slotBar({ ...slots, tone: "accent", max: 2 }, place).join(""),
      `${opening("SlotBar", "accent")}<div class="strip slots"><div class="part t-good" id="e2"></div>` +
        '<div class="part t-accent" id="e3"></div></div>' +
        '<div><span class="said">2 of 2</span></div><div class="entries">' +
        `${entry("good", "<bdi>passed</bdi>", "one")}${entry("accent", "slot 2", "two")}</div></div>`,
    );
    for (const [max, drawn, words] of [
      [100, 100, "0 of 100"],
      [1_000, 100, "0 of 1000, 100 of the 1000 empty slots drawn"],
    ]) {
      assert.equal(
        slotBar({ kind: "SlotBar", key: "bar", max: Number(max) }, place).join(""),
        `${opening("SlotBar")}<div class="strip slots">${none.repeat(Number(drawn))}</div>` +
          `<div><span class="said">${words}</span></div><div class="entries"></div></div>`,
      );
    }
  });

  it("draws a StatBar's value as a part of its total", () => {
    assert.equal(
      statBar({ kind: "StatBar", key: "bar", tone: "good", value: 1, total: 3 }, place).join(""),
      `${opening("StatBar", "good")}<div class="strip"><div class="part t-good" style="width:33.3333%"></div></div>` +
        "<div>1 of 3</div></div>",
    );
  });

  it("draws a StepBar's steps by their status, one it does not know as todo", () => {
    const steps = /** @type {StepBarElement} */ (
      /** @type {unknown} */ ({
        kind: "StepBar",
        key: "bar",
        steps: [
          { key: "one", text: "Plan", status: "done" },
          { key: "two", status: "current" },
          { key: "three", text: "Land", status: "waiting" },
        ],
      })
    );
    const unknown = "<bdi>waiting</bdi>, a name this page does not know, drawn as todo";
    assert.equal(
      stepBar(steps, place).join(""),
      `${opening("StepBar")}<div class="steps">` +
        `<div class="step s-done" id="e2" data-outline="step">${CHEVRON}<bdi>Plan</bdi> ` +
        '<span class="said">✓ done</span> ' +
        '<span class="fact">key <bdi>one</bdi></span></div>' +
        `<div class="step s-current" id="e3" data-outline="step">${CHEVRON}<span class="said">▸ current</span> ` +
        '<span class="fact">key <bdi>two</bdi></span></div>' +
        `<div class="step s-todo" id="e4" data-outline="step">${CHEVRON}<bdi>Land</bdi> ` +
        '<span class="said">to do</span> ' +
        `<span class="fact">key <bdi>three</bdi> · ${unknown}</span></div></div></div>`,
    );
  });
});
