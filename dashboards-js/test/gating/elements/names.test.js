// Holds the package's copies of the names of board-elements/1, src/elements/names.js, to the schema: each list equals
// the schema's, in its order.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ACTION_KINDS,
  CORNERS,
  ELEMENT_KINDS,
  HEADS,
  MARK_KINDS,
  PLACEMENT_KINDS,
  STATES,
  STEP_STATUSES,
  TEXT_ROLES,
  TONES,
} from "../../../src/elements/names.js";
import { enumOf, kindsOf, readSchema } from "../contract/support.js";

const schema = readSchema("board-elements");

describe("src/elements/names.js", () => {
  it("holds the kinds of the four unions of board-elements/1, in its order", () => {
    assert.deepEqual(ELEMENT_KINDS, kindsOf(schema, "element"), "the kinds of element are the schema's");
    assert.deepEqual(MARK_KINDS, kindsOf(schema, "mark"), "the kinds of mark are the schema's");
    assert.deepEqual(ACTION_KINDS, kindsOf(schema, "action"), "the kinds of action are the schema's");
    assert.deepEqual(PLACEMENT_KINDS, kindsOf(schema, "placement"), "the kinds of placement are the schema's");
    assert.deepEqual(
      [ELEMENT_KINDS.length, MARK_KINDS.length, ACTION_KINDS.length, PLACEMENT_KINDS.length],
      [31, 7, 7, 4],
      "board-elements/1 has 31 kinds of element, 7 marks, 7 actions and 4 placements",
    );
  });

  it("holds the tones, the text roles and the states of board-elements/1, in its order", () => {
    assert.deepEqual(TONES, enumOf(schema, "tone"), "the tones are the schema's");
    assert.deepEqual(TEXT_ROLES, enumOf(schema, "textRole"), "the text roles are the schema's");
    assert.deepEqual(STATES, enumOf(schema, "state"), "the states are the schema's");
    assert.deepEqual(
      [TONES.length, TEXT_ROLES.length, STATES.length],
      [43, 7, 2],
      "board-elements/1 has 43 tones, 7 text roles and 2 states",
    );
  });

  it("holds a Box's corners, a Line's heads and a step's status as the schema names them, in its order", () => {
    assert.deepEqual(CORNERS, schema.$defs?.Box?.properties?.corners?.enum, "a Box's corners are the schema's");
    assert.deepEqual(HEADS, schema.$defs?.Line?.properties?.heads?.enum, "a Line's heads are the schema's");
    assert.deepEqual(STEP_STATUSES, schema.$defs?.step?.properties?.status?.enum, "a step's statuses are the schema's");
  });

  it("holds every list frozen", () => {
    for (const list of [
      ELEMENT_KINDS,
      MARK_KINDS,
      ACTION_KINDS,
      PLACEMENT_KINDS,
      TONES,
      TEXT_ROLES,
      STATES,
      CORNERS,
      HEADS,
      STEP_STATUSES,
    ]) {
      assert.ok(Object.isFrozen(list), `the list that begins ${String(list[0])} is frozen`);
    }
  });
});
