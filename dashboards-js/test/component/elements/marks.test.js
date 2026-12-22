// Holds src/elements/marks.js: the 7 constructors of a mark, their fields, and the tone a mark keeps.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "../../../src/elements/build.js";
import { Arrow, FillPulse, FullPulse, Pulse, Ring, RingPulse, Tracer } from "../../../src/elements/marks.js";

describe("src/elements/marks.js", () => {
  it("writes the five marks that take a tone alone as their kind, with no argument or an empty one", () => {
    for (const make of [Ring, Pulse, RingPulse, FillPulse, FullPulse]) {
      assert.deepEqual(make(), { kind: make.name });
      assert.deepEqual(make({}), { kind: make.name });
      assert.deepEqual(make({ tone: "good" }), { kind: make.name, tone: "good" });
      assert.ok(Object.isFrozen(make()));
      assert.throws(() => make({ tone: /** @type {any} */ ("sunset") }), {
        name: "TypeError",
        message: new RegExp(`^${make.name}: the "tone"`),
      });
      assert.throws(() => make(/** @type {any} */ (null)), {
        name: "TypeError",
        message: /argument must be of type object/,
      });
    }
  });

  it("holds an Arrow to its to, and a Tracer to its to and its text", () => {
    assert.deepEqual(Arrow({ to: "card", tone: "accent" }), { kind: "Arrow", to: "card", tone: "accent" });
    assert.throws(() => Arrow(/** @type {any} */ ({})), { name: "TypeError", message: /^Arrow: the "to" field/ });
    assert.throws(() => Arrow({ to: "a b" }), { name: "TypeError", message: /^Arrow: the "to" field must be a key/ });
    assert.deepEqual(Tracer({ to: "part", text: "12" }), { kind: "Tracer", to: "part", text: "12" });
    assert.throws(() => Tracer(/** @type {any} */ ({ to: "part" })), {
      name: "TypeError",
      message: /^Tracer: the "text" field/,
    });
    assert.throws(() => Tracer(/** @type {any} */ ({ to: "part", text: "1", via: "x" })), {
      name: "TypeError",
      message: /^Tracer: the "via" field is not a field of Tracer/,
    });
  });

  it("keeps a tone it is given; the element that holds it leaves out a tone equal to its own", () => {
    const ring = Ring({ tone: "neutral" });
    assert.deepEqual(ring, { kind: "Ring", tone: "neutral" });
    assert.deepEqual(build("Box", { key: "b", marks: [ring] })["marks"], [{ kind: "Ring" }]);
    assert.deepEqual(build("Box", { key: "b", tone: "good", marks: [ring] })["marks"], [
      { kind: "Ring", tone: "neutral" },
    ]);
  });
});
