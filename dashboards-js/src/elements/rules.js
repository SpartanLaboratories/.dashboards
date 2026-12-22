// The rules of board-elements/1 that its schema cannot state, as contract/README.md gives them. Two stand within one
// element, text-or-time and bar-bounds, and are shared by the constructors, which refuse a break, and the validation,
// which reports it; the six others stand across elements and are the validation's alone. Every function here is pure
// and never throws: what it cannot read gives no problem, since the schema refuses that.
import { FORMS } from "./forms.js";
import { PLACEMENT_KINDS } from "./names.js";
import { ruleProblem } from "./problem.js";

/** @typedef {import("./types.js").RuleProblem} RuleProblem */
/** @typedef {import("./reading.js").Placed} Placed */
/** @typedef {{ readonly [key: string]: unknown }} Fields */

//region What the rules read of each kind
/**
 * For each kind of element, the fields of its form that hold elements and those that hold parts, slots or steps, each
 * in the form's order; a kind the major does not hold has neither.
 * @type {ReadonlyMap<string, { readonly lists: readonly string[]; readonly keyed: readonly string[] }>}
 */
const READ = new Map(
  [...FORMS.values()]
    .filter((form) => form.group === "element")
    .map((form) => [
      form.name,
      {
        lists: form.fields
          .filter((field) => field.type === "list" && field.of.type === "union" && field.of.of === "element")
          .map((field) => field.name),
        // A list of points is left out: a point carries no key.
        keyed: form.fields
          .filter((field) => field.type === "list" && field.of.type === "object" && field.of.form !== "point")
          .map((field) => field.name),
      },
    ]),
);

// The kind of element each action that names a target must name.
/** @type {ReadonlyMap<unknown, string>} */
const TARGET_KINDS = new Map([
  ["showTab", "Tab"],
  ["toggle", "Disclosure"],
  ["setSwitch", "Switch"],
]);

/**
 * Whether a value is an object that is no list.
 * @param {unknown} value
 * @returns {value is Fields}
 */
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * The value as a list: an empty one for anything that is no array.
 * @param {unknown} value
 * @returns {readonly unknown[]}
 */
function listOf(value) {
  return Array.isArray(value) ? value : [];
}

/**
 * A field of an object, read as an own property: undefined where the object has none.
 * @param {Fields} object
 * @param {string} name
 * @returns {unknown}
 */
function fieldOf(object, name) {
  return Object.hasOwn(object, name) ? object[name] : undefined;
}
//endregion

//region Within one element
/**
 * A break of a rule that stands within one element: the rule, the field the break stands at ("" for the element
 * itself), and what was found, for a person.
 * @typedef {{
 *   readonly rule: "text-or-time" | "bar-bounds";
 *   readonly field: string;
 *   readonly message: string;
 * }} OneElementBreak
 */

/**
 * The breaks of the rules that stand within one element: a Text that holds both text and time, or neither
 * (text-or-time, at the element); a StatBar whose value is above its total (bar-bounds, at its value); a SlotBar that
 * holds more slots than its max (bar-bounds, at its slots). A value of another form than the rule reads gives no break.
 * It is pure and never throws for any JSON object as the fields.
 * @param {string} kind  the element's kind
 * @param {Readonly<Record<string, unknown>>} fields  the element's fields
 * @returns {readonly OneElementBreak[]}  frozen, in the order above; empty for an element that breaks none
 */
export function inOneElement(kind, fields) {
  /** @type {OneElementBreak[]} */
  const breaks = [];
  // True when text and time are both missing or both present, the two breaks of text-or-time.
  if (kind === "Text" && (fields["text"] === undefined) === (fields["time"] === undefined)) {
    breaks.push(
      Object.freeze({
        rule: "text-or-time",
        field: "",
        message:
          fields["text"] === undefined ? "a Text holds neither text nor time" : "a Text holds both text and time",
      }),
    );
  }
  const { value, total, max, slots } = fields;
  if (kind === "StatBar" && typeof value === "number" && typeof total === "number" && value > total) {
    breaks.push(
      Object.freeze({
        rule: "bar-bounds",
        field: "value",
        message: `a StatBar's value, ${value}, is above its total, ${total}`,
      }),
    );
  }
  if (kind === "SlotBar" && Array.isArray(slots) && typeof max === "number" && slots.length > max) {
    breaks.push(
      Object.freeze({
        rule: "bar-bounds",
        field: "slots",
        message: `a SlotBar holds ${slots.length} slots, more than its max, ${max}`,
      }),
    );
  }
  return Object.freeze(breaks);
}
//endregion

//region Across elements
/**
 * The break of tabs-together in one list of elements: the first entry with a string kind that is no Tab, in a list
 * that holds a Tab.
 * @param {unknown} list
 * @param {string} at  the list's place
 * @returns {readonly RuleProblem[]}
 */
function tabProblems(list, at) {
  const kinds = listOf(list).map((entry) => {
    const kind = isObject(entry) ? fieldOf(entry, "kind") : undefined;
    return typeof kind === "string" ? kind : undefined;
  });
  const other = kinds.findIndex((kind) => kind !== undefined && kind !== "Tab");
  if (!kinds.includes("Tab") || other === -1) {
    return [];
  }
  return [
    ruleProblem(
      "tabs-together",
      `${at}/${other}`,
      `a ${String(kinds[other])} stands in a list that holds a Tab: a list that holds a Tab holds Tabs alone`,
    ),
  ];
}

/**
 * The breaks of the rules of board-elements/1 that stand across elements, as a reader of the major finds them:
 * key-once, key-target, target-kind, tabs-together, canvas-place and subject-once; inOneElement gives the two others.
 * Keys are counted in the order of the elements read, each element's own key before the keys of the parts, slots or
 * steps its kind takes; a key is read only where it is a string. An element of a kind the major does not hold is read
 * for its kind and its key alone: its key is counted and found, it is no Tab, Disclosure or Switch, and nothing else of
 * it is read. A child of a Group whose placement the major does not hold may carry at and size. It is pure, reads only
 * own properties, and never throws for any JSON value as the document with the elements readDocument read of it.
 * @param {unknown} document  the document the elements were read from
 * @param {readonly Placed[]} placed  the elements a reader reads, as readDocument gives them
 * @returns {readonly RuleProblem[]}  frozen, in the order they were found; empty for a document that is no object
 */
export function acrossElements(document, placed) {
  /** @type {RuleProblem[]} */
  const problems = [];
  if (!isObject(document)) {
    return Object.freeze(problems);
  }

  // key-once: the keys of the elements and of the bars' parts, slots and steps are counted together.
  /** @type {Map<string, Fields>} */
  const elementByKey = new Map();
  /** @type {Set<string>} */
  const keys = new Set();
  /**
   * @param {unknown} key
   * @param {string} at
   */
  const count = (key, at) => {
    if (typeof key !== "string") {
      return;
    }
    if (keys.has(key)) {
      problems.push(ruleProblem("key-once", at, `the key ${key} stands a second time`));
    }
    keys.add(key);
  };
  for (const { element, at } of placed) {
    const key = fieldOf(element, "key");
    count(key, `${at}/key`);
    // The first element with a key is the one a target or an Arrow names; a later one breaks key-once.
    if (typeof key === "string" && !elementByKey.has(key)) {
      elementByKey.set(key, element);
    }
    for (const field of READ.get(String(fieldOf(element, "kind")))?.keyed ?? []) {
      listOf(fieldOf(element, field)).forEach((part, index) => {
        if (isObject(part)) {
          count(fieldOf(part, "key"), `${at}/${field}/${index}/key`);
        }
      });
    }
  }

  problems.push(
    ...tabProblems(fieldOf(document, "header"), "/header"),
    ...tabProblems(fieldOf(document, "footer"), "/footer"),
  );
  // subject-once: the inspector holds one entry at most for a selection key.
  /** @type {Set<string>} */
  const subjects = new Set();
  listOf(fieldOf(document, "inspector")).forEach((entry, index) => {
    if (!isObject(entry)) {
      return;
    }
    problems.push(...tabProblems(fieldOf(entry, "children"), `/inspector/${index}/children`));
    const subject = fieldOf(entry, "subject");
    if (typeof subject === "string") {
      if (subjects.has(subject)) {
        problems.push(
          ruleProblem(
            "subject-once",
            `/inspector/${index}/subject`,
            `the inspector holds a second entry for ${subject}`,
          ),
        );
      }
      subjects.add(subject);
    }
  });

  for (const { element, at, parent } of placed) {
    const kind = fieldOf(element, "kind");
    const reading = READ.get(String(kind));
    if (reading === undefined) {
      continue;
    }
    for (const field of reading.lists) {
      problems.push(...tabProblems(fieldOf(element, field), `${at}/${field}`));
    }

    // canvas-place: at is for a child of a Group placed as a canvas, and for no other element; so is size.
    const place = parent !== undefined && fieldOf(parent, "kind") === "Group" ? fieldOf(parent, "place") : undefined;
    const placement = isObject(place) ? fieldOf(place, "kind") : undefined;
    const onCanvas = placement === "canvas";
    const placedUnknown = typeof placement === "string" && !PLACEMENT_KINDS.includes(placement);
    if (onCanvas && fieldOf(element, "at") === undefined) {
      problems.push(ruleProblem("canvas-place", at, "a child of a Group placed as a canvas carries no at"));
    }
    if (!onCanvas && !placedUnknown) {
      for (const field of ["at", "size"]) {
        if (fieldOf(element, field) !== undefined) {
          problems.push(
            ruleProblem(
              "canvas-place",
              `${at}/${field}`,
              `an element that is no child of a Group placed as a canvas carries ${field}`,
            ),
          );
        }
      }
    }

    // key-target and target-kind: an action's target is an element of the document, of the kind the action acts on.
    const action = fieldOf(element, "action");
    const actionKind = isObject(action) ? fieldOf(action, "kind") : undefined;
    const target = isObject(action) ? fieldOf(action, "target") : undefined;
    const wanted = TARGET_KINDS.get(actionKind);
    if (wanted !== undefined && typeof target === "string") {
      const named = elementByKey.get(target);
      if (named === undefined) {
        problems.push(
          ruleProblem(
            "key-target",
            `${at}/action/target`,
            `a ${String(actionKind)} action names ${target}, a key no element of the document carries`,
          ),
        );
      } else if (fieldOf(named, "kind") !== wanted) {
        problems.push(
          ruleProblem(
            "target-kind",
            `${at}/action/target`,
            `a ${String(actionKind)} action names ${target}, a ${String(fieldOf(named, "kind"))} and no ${wanted}`,
          ),
        );
      }
    }

    // key-target: an Arrow ends at an element; a Tracer at an element or at a bar's part, slot or step.
    listOf(fieldOf(element, "marks")).forEach((mark, index) => {
      const to = isObject(mark) ? fieldOf(mark, "to") : undefined;
      if (!isObject(mark) || typeof to !== "string") {
        return;
      }
      const markKind = fieldOf(mark, "kind");
      if (markKind === "Arrow" && !elementByKey.has(to)) {
        problems.push(
          ruleProblem(
            "key-target",
            `${at}/marks/${index}/to`,
            `an Arrow names ${to}, a key no element of the document carries`,
          ),
        );
      }
      if (markKind === "Tracer" && !keys.has(to)) {
        problems.push(
          ruleProblem(
            "key-target",
            `${at}/marks/${index}/to`,
            `a Tracer names ${to}, a key no element, part, slot or step of the document carries`,
          ),
        );
      }
    });
  }
  return Object.freeze(problems);
}
//endregion
