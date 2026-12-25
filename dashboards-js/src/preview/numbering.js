// The ids and the names of a document's page. An id is a number in document order and never a key, since a key may hold
// any character but white space; a name is what a link to an element says. The numbering of a document is made once and
// is only read after that. Every function is pure.
import { FORMS, formOf } from "../elements/forms.js";
import { shorten, textHtml } from "./text.js";

/** @import { Form } from "../elements/forms.js" */
/** @import { Placed } from "../elements/reading.js" */
/** @import { Tree } from "../elements/types.js" */

/**
 * The ids and names of a document's page: ids, from the key of each element, part, slot and step to its id, e1, e2 and
 * so on in document order; names, from the same key to its name in a link; and entries, from the subject of each entry
 * of the inspector to its id, i1, i2 and so on.
 * @typedef {{
 *   readonly ids: ReadonlyMap<string, string>;
 *   readonly names: ReadonlyMap<string, string>;
 *   readonly entries: ReadonlyMap<string, string>;
 * }} Numbering
 */

/**
 * Whether the page knows a kind of element, and so draws more of it than its kind and its key. Pure.
 * @param {string} kind
 * @returns {boolean}
 */
export function isKnownKind(kind) {
  return FORMS.get(kind)?.group === "element";
}

/**
 * The lists of a form whose entries carry a key of their own, its parts, slots or steps: each list's field, and the
 * name of its entries' form, which is what an entry with no text is called.
 * @param {Form} form
 * @returns {readonly { readonly field: string; readonly called: string }[]}
 */
function keyedLists(form) {
  return form.fields.flatMap((field) => {
    if (field.type !== "list" || field.of.type !== "object") {
      return [];
    }
    const called = field.of.form;
    return formOf(called).fields.some(({ name }) => name === "key") ? [{ field: field.name, called }] : [];
  });
}

/**
 * Numbers a document: each element it is given, and after it its parts, slots or steps. An element of a kind the page
 * does not know is numbered, and nothing inside it. A name is the text, shortened, or, where there is none or it is
 * white space alone, the kind (part, slot or step for those) and the key, shortened as well. Pure.
 * @param {Tree} document  a valid document
 * @param {readonly Placed[]} placed  its elements in document order, as readDocument gives them
 * @returns {Numbering}
 */
export function numberDocument(document, placed) {
  /** @type {Map<string, string>} */
  const ids = new Map();
  /** @type {Map<string, string>} */
  const names = new Map();
  /**
   * @param {{ readonly [field: string]: unknown }} holder  what carries the key
   * @param {string} called  what it is called where it has no text
   * @param {boolean} takesText  whether its text is read
   */
  const add = (holder, called, takesText) => {
    const key = String(holder["key"]);
    const text = takesText ? holder["text"] : undefined;
    ids.set(key, `e${ids.size + 1}`);
    names.set(key, (typeof text === "string" && shorten(text)) || shorten(`${called} ${key}`));
  };
  for (const { element } of placed) {
    const kind = String(element["kind"]);
    if (!isKnownKind(kind)) {
      add(element, kind, false);
      continue;
    }
    const form = formOf(kind);
    add(
      element,
      kind,
      form.fields.some(({ name }) => name === "text"),
    );
    for (const { field, called } of keyedLists(form)) {
      const list = /** @type {readonly { readonly [field: string]: unknown }[]} */ (element[field] ?? []);
      for (const entry of list) {
        add(entry, called, true);
      }
    }
  }
  const entries = new Map((document.inspector ?? []).map(({ subject }, index) => [subject, `i${index + 1}`]));
  return Object.freeze({ ids, names, entries });
}

/**
 * The id of an element, a part, a slot or a step. Pure.
 * @param {Numbering} numbering
 * @param {string} key  a key of the document, as every end of a connector and every target of an action is
 * @returns {string}
 */
export function idOf(numbering, key) {
  return /** @type {string} */ (numbering.ids.get(key));
}

/**
 * A link to an element, a part, a slot or a step, in its name. Pure.
 * @param {Numbering} numbering
 * @param {string} key  a key of the document
 * @returns {string}  HTML
 */
export function linkTo(numbering, key) {
  return `<a href="#${idOf(numbering, key)}">${textHtml(/** @type {string} */ (numbering.names.get(key)))}</a>`;
}

/**
 * A subject as the page says it: a link to the inspector's entry for it, or, where there is none, the subject alone.
 * Pure.
 * @param {Numbering} numbering
 * @param {string} subject  a selection key
 * @returns {string}  HTML
 */
export function subjectHtml(numbering, subject) {
  const entry = numbering.entries.get(subject);
  return entry === undefined ? textHtml(subject) : `<a href="#${entry}">${textHtml(subject)}</a>`;
}
