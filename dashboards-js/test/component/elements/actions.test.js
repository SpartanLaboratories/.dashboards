// Holds src/elements/actions.js: the 7 constructors of an action and the fields each requires.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openBoard, openFile, openLink, select, setSwitch, showTab, toggle } from "../../../src/elements/actions.js";

/**
 * Asserts that a call throws a TypeError of a constructor that names a field.
 * @param {() => unknown} call
 * @param {string} name
 * @param {string} field
 */
function refuses(call, name, field) {
  assert.throws(call, { name: "TypeError", message: new RegExp(`^${name}: the "${field.replaceAll("[", "\\[")}`) });
}

describe("src/elements/actions.js", () => {
  it("writes each action, kind first, frozen", () => {
    /** @type {readonly (readonly [Record<string, unknown>, Record<string, unknown>])[]} */
    const written = [
      [select({ keys: ["row:gating"] }), { kind: "select", keys: ["row:gating"] }],
      [showTab({ target: "tab" }), { kind: "showTab", target: "tab" }],
      [toggle({ target: "details" }), { kind: "toggle", target: "details" }],
      [setSwitch({ target: "scale", on: true }), { kind: "setSwitch", target: "scale", on: true }],
      [
        openBoard({ board: "example-owner/repo/plan.json" }),
        { kind: "openBoard", board: "example-owner/repo/plan.json" },
      ],
      [openLink({ href: "https://example.com/" }), { kind: "openLink", href: "https://example.com/" }],
      [openFile({ path: "docs/plan.md" }), { kind: "openFile", path: "docs/plan.md" }],
    ];
    for (const [value, expected] of written) {
      assert.deepEqual(value, expected);
      assert.equal(Object.keys(value)[0], "kind");
      assert.ok(Object.isFrozen(value));
    }
  });

  it("refuses each action's required fields missing", () => {
    refuses(() => select(/** @type {any} */ ({})), "select", "keys");
    refuses(() => showTab(/** @type {any} */ ({})), "showTab", "target");
    refuses(() => toggle(/** @type {any} */ ({})), "toggle", "target");
    refuses(() => setSwitch(/** @type {any} */ ({ target: "s" })), "setSwitch", "on");
    refuses(() => openBoard(/** @type {any} */ ({})), "openBoard", "board");
    refuses(() => openLink(/** @type {any} */ ({})), "openLink", "href");
    refuses(() => openFile(/** @type {any} */ ({})), "openFile", "path");
  });

  it("holds a selection to one key or more, none of white space alone", () => {
    refuses(() => select({ keys: [] }), "select", "keys");
    refuses(() => select({ keys: ["row:a", " \t"] }), "select", "keys[1]");
    assert.deepEqual(select({ keys: [" a "] }), { kind: "select", keys: [" a "] });
  });

  it("holds openBoard's key to a data document's key of 160 characters or less", () => {
    const prefix = "example-owner/repo/";
    const suffix = "/plan.json";
    const longest = `${prefix}${"a".repeat(160 - prefix.length - suffix.length)}${suffix}`;
    const tooLong = `${prefix}${"a".repeat(161 - prefix.length - suffix.length)}${suffix}`;
    assert.equal(openBoard({ board: longest }).board.length, 160);
    refuses(() => openBoard({ board: tooLong }), "openBoard", "board");
    refuses(() => openBoard({ board: "example-owner/con/plan.json" }), "openBoard", "board");
  });

  it("holds openLink's address and openFile's path to their patterns, and setSwitch's on to a boolean", () => {
    refuses(() => openLink({ href: "javascript:void(0)" }), "openLink", "href");
    refuses(() => openFile({ path: "../notes.md" }), "openFile", "path");
    refuses(() => openFile({ path: "a\\b" }), "openFile", "path");
    refuses(() => setSwitch({ target: "s", on: /** @type {any} */ ("yes") }), "setSwitch", "on");
  });
});
