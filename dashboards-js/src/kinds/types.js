// The types of the registry of board kinds: a kind's id, a kind, the registry, and the outcome a kind's code returns.
// Types alone: the module exports no value. Every type is a readonly plain object, with no class.

/** @import { Problem, Tree } from "../elements/types.js" */

/**
 * The id of a kind of board.
 * @typedef {"plan-board" | "work-board" | "org-work-board"} BoardKindId
 */

/**
 * What a kind's code returns: its value, or the problems that kept it from one. The two forms are told apart by
 * success alone; both are frozen, and problems is a frozen list of one problem or more.
 * @template T
 * @typedef {{ readonly success: true; readonly value: T }
 *   | { readonly success: false; readonly problems: readonly Problem[] }} Outcome
 */

/**
 * A kind of board: its id, the exact schema names of the data documents it reads, each <name>/<major>, and its code,
 * which makes the board's tree from the board's data documents, given in the order the index lists them, the first the
 * one that names the board. The code is pure and never throws for any JSON values, an empty list or one shorter than
 * it reads among them: it returns a failure, whose problems are rule problems at places in the document that is wrong.
 * @typedef {{
 *   readonly id: BoardKindId;
 *   readonly schemas: readonly string[];
 *   readonly makeTree: (documents: readonly unknown[]) => Outcome<Tree>;
 * }} BoardKind
 */

/**
 * A registry of board kinds: frozen, and never changed in place. Adding a kind gives a new registry.
 * @typedef {{ readonly kinds: readonly BoardKind[] }} BoardKinds
 */

export {};
