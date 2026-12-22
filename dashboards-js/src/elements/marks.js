// The constructors of the 7 kinds of mark, one for each, named as the kind it writes. A mark stands on an element, in
// its marks, and is never a child. Each constructor takes one object of the mark's fields, kind aside, and returns a
// frozen plain value: kind first, then its fields in the schema's order. A mark keeps a tone it is given; the element
// that holds it leaves out a tone equal to its own. Every constructor is pure.
import { build } from "./build.js";

/** @import * as Types from "./types.js" */

/**
 * A Ring: a ring around the element it stands on. The constructor is pure.
 * @param {Omit<Types.RingMark, "kind">} [fields]  its tone, if it has one of its own
 * @returns {Types.RingMark}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Ring, naming the field.
 */
export function Ring(fields) {
  return /** @type {Types.RingMark} */ (build("Ring", fields));
}

/**
 * A Pulse: a pulse on the element it stands on. The constructor is pure.
 * @param {Omit<Types.PulseMark, "kind">} [fields]  its tone, if it has one of its own
 * @returns {Types.PulseMark}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Pulse, naming the field.
 */
export function Pulse(fields) {
  return /** @type {Types.PulseMark} */ (build("Pulse", fields));
}

/**
 * A RingPulse: a Pulse drawn as a ring around the element it stands on. The constructor is pure.
 * @param {Omit<Types.RingPulseMark, "kind">} [fields]  its tone, if it has one of its own
 * @returns {Types.RingPulseMark}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a RingPulse, naming the field.
 */
export function RingPulse(fields) {
  return /** @type {Types.RingPulseMark} */ (build("RingPulse", fields));
}

/**
 * A FillPulse: a Pulse drawn as the fill of the element it stands on. The constructor is pure.
 * @param {Omit<Types.FillPulseMark, "kind">} [fields]  its tone, if it has one of its own
 * @returns {Types.FillPulseMark}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a FillPulse, naming the field.
 */
export function FillPulse(fields) {
  return /** @type {Types.FillPulseMark} */ (build("FillPulse", fields));
}

/**
 * A FullPulse: a Pulse drawn as both the ring and the fill of the element it stands on. The constructor is pure.
 * @param {Omit<Types.FullPulseMark, "kind">} [fields]  its tone, if it has one of its own
 * @returns {Types.FullPulseMark}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a FullPulse, naming the field.
 */
export function FullPulse(fields) {
  return /** @type {Types.FullPulseMark} */ (build("FullPulse", fields));
}

/**
 * An Arrow: an arrow from the element it stands on to the element whose key is to (rule key-target, which the
 * validation checks). The constructor is pure.
 * @param {Omit<Types.ArrowMark, "kind">} fields  its to and, if it has one of its own, its tone
 * @returns {Types.ArrowMark}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of an Arrow, naming the field.
 */
export function Arrow(fields) {
  return /** @type {Types.ArrowMark} */ (build("Arrow", fields));
}

/**
 * A Tracer: a line from a summary figure, the element it stands on, to the element, part, slot or step whose key is to
 * (rule key-target, which the validation checks), carrying the value text. The constructor is pure.
 * @param {Omit<Types.TracerMark, "kind">} fields  its to, its text and, if it has one of its own, its tone
 * @returns {Types.TracerMark}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Tracer, naming the field.
 */
export function Tracer(fields) {
  return /** @type {Types.TracerMark} */ (build("Tracer", fields));
}
