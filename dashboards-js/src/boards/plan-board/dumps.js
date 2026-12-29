// What the ABI dumps say of a change, drawn at the head of the API changes: on an issue's board each dump that
// changed, with its figures, a Bar of its members, what the check of removals finds, how many of its new types an API
// entry names, and which none does, and its new interfaces and abstract classes; on a tracking issue's board the
// classes after each unit's merge. Here stand too the two Badges of an API entry's tiers and the inspector's entry of
// a new interface. A dump, and an interface of one, is drawn once, the first that names it. Every function here is
// pure.
import { select } from "../../elements/actions.js";
import { Badge, Bar, Card, CodeLabel, Group, Row, Tag, Text } from "../../elements/elements.js";
import { wrap } from "../../elements/placements.js";
import { known, pillOf } from "../looks.js";
import { captionOf, cellOf, headed, issueChip, keyPart, kept, lineOf } from "../parts.js";
import { systemOf, systemTone } from "../systems.js";
import { counted } from "../words.js";
import { consequenceKey, rowKey, seamKey } from "./references.js";
import { numberedName } from "./row-parts.js";
import { eachOnce, isLandedState, isLeftForLater, rowState } from "./standing.js";
import { DUMP_CHECKS, EXTEND_TIERS, TIERS } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */

/**
 * A dump as it is drawn: n, its place in the data's list from 1; name, its path, or the words it goes by with none;
 * and its new interfaces and abstract classes, each once.
 * @typedef {Model.AbiDump & { readonly n: number; readonly name: string }} Drawn
 */

//region What is read of the dumps
// The text between two backticks: a code span.
//language=RegExp
const CODE_SPAN = /`([^`]+)`/gu;
// The name a code span begins with: a capital, then letters, digits and underscores.
//language=RegExp
const FIRST_NAME = /^([A-Z][A-Za-z0-9_]*)/u;

/**
 * The code spans of a text, each without the white space at its ends.
 * @param {string | undefined} text
 * @returns {readonly string[]}
 */
function spansOf(text) {
  return [...(text ?? "").matchAll(CODE_SPAN)].map(([, code = ""]) => code.trim());
}

/**
 * The types an API entry names: of each code span of its surface, the name it begins with.
 * @param {Model.ApiChange} entry
 * @returns {readonly string[]}  each once
 */
function namesIn(entry) {
  return [...new Set(spansOf(entry.surface).flatMap((code) => FIRST_NAME.exec(code)?.[1] ?? []))];
}

/**
 * The dumps of a board, each once, the first of a path; none on a tracking issue's board and with no record.
 * @param {Model.Board} board
 * @returns {readonly Drawn[]}
 */
function dumpsOf({ model, weighed }) {
  if (model.tracking) {
    return [];
  }
  const numbered = (weighed?.impact.dump?.dumps ?? []).map((dump, index) => ({
    ...dump,
    n: index + 1,
    name: dump.path ?? `Dump ${index + 1}`,
    seams: eachOnce(dump.seams, ({ name }) => name),
  }));
  return eachOnce(numbered, ({ path }) => path);
}

/**
 * The API entries of a board, weighed.
 * @param {Model.Board} board
 * @returns {readonly (Model.WeighedEntry & { readonly entry: Model.ApiChange })[]}
 */
function apiOf(board) {
  return board.weighed?.sections.api ?? [];
}

/**
 * The API entry of a new interface: the first added entry that names it, else the first that is no removal.
 * @param {Model.Seam} seam
 * @param {Model.Board} board
 * @returns {(Model.WeighedEntry & { readonly entry: Model.ApiChange }) | undefined}
 */
function entryOf(seam, board) {
  const naming = apiOf(board).filter(({ entry }) => namesIn(entry).includes(seam.name));
  return naming.find(({ entry }) => entry.change === "added") ?? naming.find(({ entry }) => entry.change !== "removed");
}

/**
 * The opt-in gate an API entry names: the first code span of its summary that is an opt-in annotation.
 * @param {Model.ApiChange | undefined} entry
 * @returns {string | undefined}
 */
function gateOf(entry) {
  return spansOf(entry?.summary).find(
    (code) => code.startsWith("@SubclassOptInRequired(") || code.startsWith("@OptIn("),
  );
}

/**
 * What the dump cannot show of a new interface.
 * @param {Model.ApiChange | undefined} entry  its API entry
 * @param {string | undefined} gate  the gate that entry names
 * @returns {string | undefined}  undefined where the dump leaves nothing open
 */
function gapOf(entry, gate) {
  if (gate !== undefined) {
    return "the dump does not record this gate";
  }
  if (entry === undefined) {
    return "no API entry names it, so its tiers are not stated";
  }
  return entry.extendTier === "experimental" || entry.extendTier === "supported-extension"
    ? "the dump does not record an opt-in gate, and its entry names none"
    : undefined;
}

/**
 * What kind of type a new interface or abstract class is, in words.
 * @param {string | undefined} kind
 * @returns {string}  another kind by its own word, none as type
 */
function kindWords(kind) {
  return kind === "abstract" ? "abstract class" : (kind ?? "type");
}

/**
 * The key the new interface an API entry names is chosen by: the first, over the dumps that changed, whose API entry
 * it is.
 * @param {Model.WeighedEntry} weighed  an entry of the consequences
 * @param {Model.Board} board
 * @returns {string | undefined}  undefined for one that is no API entry, or no new interface's
 */
export function seamNamedBy(weighed, board) {
  for (const dump of dumpsOf(board)) {
    const seam = dump.changed ? dump.seams.find((one) => entryOf(one, board) === weighed) : undefined;
    if (seam !== undefined) {
      return seamKey(dump.path, dump.n, seam.name);
    }
  }
  return undefined;
}
//endregion

//region Tiers
/** What stands for a tier that is not recorded, or that no table knows. */
const NOT_STATED = "not stated ?";

/**
 * The two Badges of an API entry's stability tiers: to call it, and to implement or subclass it.
 * @param {string} key  the key the two stand below, as call and implement
 * @param {Model.ApiChange | undefined} entry
 * @param {string} [subject]  the key of the new interface the entry names, which the second Badge carries
 * @returns {readonly Types.BadgeElement[]}
 */
export function tierBadges(key, entry, subject) {
  const call = known(TIERS, entry?.tier);
  const implement = known(EXTEND_TIERS, entry?.extendTier);
  return [
    Badge({ key: `${key}/call`, text: `call · ${call === undefined ? NOT_STATED : TIERS[call]}` }),
    Badge({
      key: `${key}/implement`,
      ...(subject === undefined ? {} : { subject }),
      text: `implement · ${implement === undefined ? NOT_STATED : EXTEND_TIERS[implement]}`,
    }),
  ];
}
//endregion

//region A dump
/** @param {number} count */
const classesWords = (count) => counted(count, "class", "classes");

/**
 * Where the dumps were read, as the parts of a line: the base and the merge, only with both.
 * @param {string} key
 * @param {Model.AbiDumps} record
 * @returns {Types.GroupElement | undefined}
 */
function readLine(key, { base, merge }) {
  if (base === undefined || merge === undefined) {
    return undefined;
  }
  return lineOf(key, [
    Text({ key: `${key}/words`, text: "Read from the dumps at the base" }),
    CodeLabel({ key: `${key}/base`, text: base }),
    Text({ key: `${key}/and`, text: "and at the merge" }),
    CodeLabel({ key: `${key}/merge`, text: merge }),
    Text({ key: `${key}/end`, text: "." }),
  ]);
}

/**
 * What the check of a dump's removals finds: nothing removed; else a removal that an API entry records, which any
 * entry does that is a removal or is breaking, whether or not it names the class; else one that none records.
 * @param {string} key
 * @param {{ readonly classes: number; readonly members: number }} lost
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function checkLine(key, lost, board) {
  /** @param {keyof typeof DUMP_CHECKS} check @param {string} words */
  const line = (check, words) =>
    lineOf(key, [pillOf(`${key}/pill`, DUMP_CHECKS[check]), Text({ key: `${key}/words`, text: words })]);
  if (lost.classes === 0 && lost.members === 0) {
    return line("kept", "No class or member the dump held at the base is gone.");
  }
  const what = `The dump lost ${classesWords(lost.classes)} and ${counted(lost.members, "member")}`;
  const isRecorded = apiOf(board).some(({ compat, entry }) => entry.change === "removed" || compat === "breaking");
  return isRecorded
    ? line("recorded", `${what}; an API entry records a removal or a breaking change.`)
    : line("unrecorded", `${what}, and no API entry records a removal or a breaking change.`);
}

/**
 * An implementation's name beside its interface: a nested one as .Name.
 * @param {Model.Seam["implementations"][number]} implementation
 * @param {Model.Seam} seam
 * @returns {string}
 */
function shortName({ name, nested }, seam) {
  return nested && name.startsWith(`${seam.name}.`) ? name.slice(seam.name.length) : name;
}

/**
 * A new interface or abstract class as a Row, which chooses it: who supplies it, what it is, and who takes it.
 * @param {string} card  its dump's Card's key
 * @param {Drawn} dump
 * @param {Model.Seam} seam
 * @param {Model.Board} board
 * @returns {Types.RowElement}
 */
function seamRow(card, dump, seam, board) {
  const key = `${card}/seams/seam/${keyPart(seam.name)}`;
  const weighed = entryOf(seam, board);
  const gate = gateOf(weighed?.entry);
  const gap = gapOf(weighed?.entry, gate);
  const subject = seamKey(dump.path, dump.n, seam.name);
  const supplied = seam.implementations.map((implementation, index) => {
    const at = `${key}/supplied/${index + 1}`;
    return Group({
      key: at,
      place: wrap(),
      children: kept([
        CodeLabel({ key: `${at}/name`, text: shortName(implementation, seam) }),
        implementation.isNew ? Tag({ key: `${at}/new`, text: "new" }) : undefined,
      ]),
    });
  });
  const takers = [...seam.takenBy, ...seam.returnedBy.map((name) => `${name} ↩`)];
  return Row({
    key,
    tone: systemTone(weighed?.system),
    subject,
    action: select({ keys: [subject] }),
    text: seam.name,
    children: kept([
      cellOf(
        `${key}/supplied`,
        "Supplied implementations",
        supplied.length === 0 ? [Text({ key: `${key}/supplied/none`, text: "none supplied" })] : supplied,
      ),
      cellOf(`${key}/what`, "What it is", [
        Text({ key: `${key}/what/words`, text: `${kindWords(seam.kind)} · ${counted(seam.members, "member")}` }),
        ...tierBadges(`${key}/what`, weighed?.entry),
        gate === undefined ? undefined : CodeLabel({ key: `${key}/what/gate`, text: gate }),
        captionOf(`${key}/what/gap`, gap === undefined ? undefined : `⚠ gap: ${gap}`),
      ]),
      cellOf(
        `${key}/taken`,
        "Taken by",
        takers.length === 0
          ? [Text({ key: `${key}/taken/none`, text: "no member of the dump takes it" })]
          : takers.map((name, index) => CodeLabel({ key: `${key}/taken/${index + 1}`, text: name })),
      ),
    ]),
  });
}

/** The kinds of a new class, in the order they are said, each with its word for one and for several. */
const CLASS_KINDS = Object.freeze(
  /** @type {const} */ ([
    ["interface", "interface", "interfaces"],
    ["abstract", "abstract class", "abstract classes"],
    ["open", "open class", "open classes"],
    ["final", "final class", "final classes"],
    ["annotation", "annotation class", "annotation classes"],
    ["nested", "nested class", "nested classes"],
  ]),
);

/**
 * The other dump of a move, after the word that leads to it.
 * @param {string} lead
 * @param {Model.Move} move
 * @returns {string}  empty where the move names none
 */
function otherDump(lead, { path }) {
  return path === undefined ? "" : ` ${lead} ${path}`;
}

/**
 * What moved between two dumps, summed over the moves of one way.
 * @param {readonly Model.Move[]} moves
 * @returns {number}  in members
 */
function membersIn(moves) {
  return moves.reduce((sum, { members }) => sum + members, 0);
}

/**
 * A dump that changed, as a Card: its figures, what moved, the Bar of its members, its new classes by kind, the
 * check, how many of its new types an API entry names, and which none does, and its new interfaces and abstract
 * classes.
 * @param {string} root  the key of the dumps
 * @param {Drawn} dump
 * @param {ReadonlySet<string>} named  the types the API entries name
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function dumpCard(root, dump, named, board) {
  const key = dump.path === undefined ? `${root}/dump-at/${dump.n}` : `${root}/dump/${keyPart(dump.path)}`;
  const { after, before, classes, members, moved } = dump;
  // The members kept from the base, with what moved in and without what moved out, less those removed: a class that
  // moved is neither added nor removed.
  const base = Math.max(0, before.members + membersIn(moved.in) - membersIn(moved.out) - members.removed);
  /** @type {readonly Types.Part[]} */
  const parts = [
    { key: `${key}/bar/base`, value: base, text: `${base} kept from the base`, tone: /** @type {const} */ ("neutral") },
    {
      key: `${key}/bar/removed`,
      value: members.removed,
      text: `${members.removed} removed`,
      tone: /** @type {const} */ ("critical"),
    },
    {
      key: `${key}/bar/added`,
      value: members.added,
      text: `${members.added} added`,
      tone: /** @type {const} */ ("good"),
    },
  ].filter(({ value }) => value > 0);
  // Two new classes of one name stand in two packages: the figure counts both, and the name is said once.
  const top = [...new Set(classes.added)].filter((name) => !name.includes("$"));
  const facades = top.filter((name) => name.endsWith("Kt"));
  const types = top.filter((name) => !name.endsWith("Kt"));
  const unnamed = types.filter((name) => !named.has(name));
  const kinds = CLASS_KINDS.flatMap(([kind, one, many]) => {
    const count = dump.addedKinds.find(([name]) => name === kind)?.[1] ?? 0;
    return count === 0 ? [] : [counted(count, one, many)];
  });
  const moves = [
    ...moved.in.map((move) => `${classesWords(move.classes)} moved in${otherDump("from", move)}`),
    ...moved.out.map((move) => `${classesWords(move.classes)} moved out${otherDump("to", move)}`),
  ];
  const facadeWords =
    facades.length === 0 ? "" : ` (and ${counted(facades.length, "file facade")} for top-level functions)`;
  return Card({
    key,
    text: dump.name,
    children: kept([
      lineOf(`${key}/figures`, [
        Text({ key: `${key}/figures/lines`, text: `${before.lines} → ${after.lines} lines` }),
        Text({
          key: `${key}/figures/classes`,
          text: `${before.classes} → ${after.classes} classes (+${classes.added.length} −${classes.removed})`,
        }),
        Text({
          key: `${key}/figures/members`,
          text: `${before.members} → ${after.members} members (+${members.added} −${members.removed})`,
        }),
      ]),
      moves.length === 0
        ? undefined
        : Text({ key: `${key}/moved`, text: `${moves.join(", ")}: not counted as added or removed.` }),
      parts.length === 0 ? undefined : Bar({ key: `${key}/bar`, parts }),
      kinds.length === 0 ? undefined : Text({ key: `${key}/kinds`, text: `New classes: ${kinds.join(" · ")}.` }),
      checkLine(`${key}/check`, { classes: classes.removed, members: members.removed }, board),
      types.length + facades.length === 0
        ? undefined
        : lineOf(`${key}/named`, [
            Text({
              key: `${key}/named/words`,
              text:
                `Named by an entry: ${types.length - unnamed.length} of the ` +
                `${counted(types.length, "new top-level type")}${facadeWords}.`,
            }),
            ...(unnamed.length === 0
              ? []
              : [
                  Text({ key: `${key}/named/rest`, text: "Not named by any entry:" }),
                  ...unnamed.map((name) => CodeLabel({ key: `${key}/named/type/${keyPart(name)}`, text: name })),
                ]),
          ]),
      headed(
        `${key}/seams`,
        "New interfaces and abstract classes",
        dump.seams.map((seam) => seamRow(key, dump, seam, board)),
      ),
    ]),
  });
}
//endregion

//region The dumps of an issue's board
/**
 * The ABI dumps of an issue's board that records consequences, or one sentence in their place: on a board that has
 * landed with no record, that their change is not recorded, and for a record of no dump, that this repository has none.
 * @param {string} key
 * @param {Model.Board} board
 * @returns {readonly Types.BoardElement[]}  none on a tracking issue's board, with no consequences, and before the
 *   landing with no record
 */
export function dumpsPart(key, board) {
  const { model, standing, weighed } = board;
  if (weighed === undefined || model.tracking) {
    return [];
  }
  const record = weighed.impact.dump;
  /** @param {string} text */
  const none = (text) => [Text({ key: `${key}/none`, text })];
  if (record === undefined) {
    return standing.landed ? none("The ABI dumps' change is not recorded on this board.") : [];
  }
  const dumps = dumpsOf(board);
  if (dumps.length === 0) {
    return none("No ABI dump in this repository: no figure to draw and nothing for the check to compare.");
  }
  const changed = dumps.filter((dump) => dump.changed);
  const still = dumps.filter((dump) => !dump.changed);
  const pathsChanged = new Set(changed.map(({ path }) => path));
  // The classes that only moved between two dumps that did not change, said once, from the dump they moved into.
  const moves = still.flatMap((dump) =>
    dump.moved.in
      .filter(({ path }) => path === undefined || !pathsChanged.has(path))
      .map((move) => `${classesWords(move.classes)}${otherDump("from", move)} to ${dump.name}`),
  );
  const same = still.filter((dump) => dump.moved.in.length + dump.moved.out.length === 0);
  const others = `${counted(same.length, "other dump")} did not change`;
  const listed = same.map((dump) => `${dump.name} ${classesWords(dump.after.classes)}`).join(", ");
  const sentences = kept([
    moves.length === 0
      ? undefined
      : Text({
          key: `${key}/moved`,
          text: `Moved to another module, no declaration changed: ${moves.join("; ")}.`,
        }),
    same.length === 0
      ? undefined
      : Text({
          key: `${key}/same`,
          text:
            `${changed.length === 0 && moves.length === 0 ? "The dumps did not change" : others}: ` +
            `${listed}; nothing added or removed.`,
        }),
  ]);
  if (changed.length === 0) {
    return [
      Card({
        key: `${key}/card`,
        text: "The ABI dumps",
        children: kept([
          ...sentences,
          readLine(`${key}/read`, record),
          checkLine(`${key}/check`, { classes: 0, members: 0 }, board),
        ]),
      }),
    ];
  }
  const api = apiOf(board);
  const named = new Set(api.flatMap(({ entry }) => namesIn(entry)));
  const isNew = new Set(changed.flatMap(({ classes }) => classes.added));
  const other = [
    ...new Set(
      api
        .filter(({ entry }) => entry.change === "added" && entry.tier !== "internal")
        .flatMap(({ entry }) => namesIn(entry)),
    ),
  ].filter((name) => !isNew.has(name));
  return kept([
    lineOf(`${key}/lede`, [
      Text({
        key: `${key}/lede/words`,
        text: "The ABI dumps compared: what the public surface gained and lost.",
      }),
      readLine(`${key}/lede/read`, record),
    ]),
    ...changed.map((dump) => dumpCard(key, dump, named, board)),
    ...sentences,
    other.length === 0
      ? undefined
      : lineOf(`${key}/other`, [
          Text({ key: `${key}/other/words`, text: "Named by an added entry, not a new class in the dump:" }),
          ...other.map((name) => CodeLabel({ key: `${key}/other/type/${keyPart(name)}`, text: name })),
        ]),
  ]);
}
//endregion

//region The classes after each unit's merge
/**
 * The parts of a unit's Bar: the classes kept from its base, which are those at it less those its merge removed; the
 * classes its merge removed; and the classes its merge added.
 * @param {Model.Dump} dump
 * @returns {readonly (readonly [string, number, Types.Tone, string])[]}  each its name, its value, its tone and its
 *   words; one of 0 left out
 */
function mergeParts({ added, classes: [before], removed }) {
  const base = Math.max(0, before - removed.classes);
  /** @type {readonly (readonly [string, number, Types.Tone, string])[]} */
  const parts = [
    ["base", base, "neutral", `${base} kept from the unit's base`],
    ["removed", removed.classes, "critical", `${removed.classes} removed`],
    ["added", added.classes, "good", `${added.classes} added`],
  ];
  return parts.filter(([, value]) => value > 0);
}

/**
 * The units whose merges are drawn: on a tracking issue's board, where the merges of two units or more changed a dump,
 * those with a figure of one dump or more, in landing order, the Rows' own.
 * @param {Model.Board} board
 * @returns {readonly { readonly row: Model.Row; readonly dump: Model.Dump }[]}  none on an issue's board, and where
 *   fewer than two units changed a dump
 */
export function unitsMerged({ model }) {
  if (!model.tracking) {
    return [];
  }
  const figured = model.rows.flatMap((row) => {
    const dump = row.unit?.dump;
    return dump !== undefined && dump.dumps >= 1 ? [{ row, dump }] : [];
  });
  return figured.filter(({ dump }) => dump.changed).length < 2 ? [] : figured;
}

/**
 * The classes in the ABI dumps after each unit's merge, on a tracking issue's board, where the merges of two units or
 * more changed a dump: the units with a figure of a dump, in landing order, each with a Bar on one scale; and what is
 * not drawn, by its reason.
 * @param {string} key
 * @param {Model.Board} board
 * @returns {readonly Types.BoardElement[]}  none on an issue's board, and where fewer than two units changed a dump
 */
export function mergesPart(key, board) {
  const { model, place, standing } = board;
  if (!model.tracking) {
    return [];
  }
  const units = model.rows.flatMap((row) => (row.unit === undefined ? [] : [{ row, unit: row.unit }]));
  const drawn = unitsMerged(board);
  const changed = drawn.filter(({ dump }) => dump.changed).length;
  if (drawn.length === 0) {
    return [];
  }
  /** @param {Model.Dump} dump */
  const lengthOf = (dump) => mergeParts(dump).reduce((sum, [, value]) => sum + value, 0);
  const longest = Math.max(...drawn.map(({ dump }) => lengthOf(dump)));
  const rows = drawn.map(({ dump, row }, index) => {
    const at = `${key}/unit/${row.id}`;
    const subject = rowKey(row, place);
    const [before, after] = dump.classes;
    const last = drawn[index - 1]?.dump.classes[1];
    const over = longest - lengthOf(dump);
    /** @type {readonly Types.Part[]} */
    const parts = [
      ...mergeParts(dump).map(([name, value, tone, text]) => ({ key: `${at}/bar/${name}`, value, text, tone })),
      ...(over > 0 ? [{ key: `${at}/bar/rest`, value: over, tone: /** @type {const} */ ("background") }] : []),
    ];
    const between = "something else changed the dumps between them";
    const apart = `${before} at its base, ${last} after the unit before it: ${between}`;
    return Row({
      key: at,
      tone: systemTone(systemOf(model, row.system)),
      subject,
      action: select({ keys: [subject] }),
      text: numberedName(row),
      children: kept([
        cellOf(`${at}/classes`, "Classes", [
          Text({ key: `${at}/classes/count`, text: dump.changed ? `${before} → ${after}` : String(after) }),
          captionOf(`${at}/break`, last === undefined || last === before ? undefined : apart),
        ]),
        cellOf(`${at}/merge`, "Its merge", [
          Text({
            key: `${at}/merge/words`,
            text: dump.changed ? `+${dump.added.classes} −${dump.removed.classes}` : "the dumps did not change",
          }),
        ]),
        cellOf(`${at}/others`, "Against the others", [
          parts.length === 0 ? undefined : Bar({ key: `${at}/bar`, parts }),
        ]),
      ]),
    });
  });
  /** @param {Model.Row} row */
  const isLanded = (row) => isLandedState(rowState(row, standing));
  /** @param {readonly { readonly row: Model.Row; readonly unit: Model.BoardUnit }[]} held */
  const chips = (held) =>
    held.map(({ row, unit }) => {
      const at = `${key}/missing/unit/${row.id}`;
      const { issue, repo } = unit.named;
      return issue === undefined ? Text({ key: at, text: unit.slug ?? row.id }) : issueChip(at, issue, repo, place);
    });
  const unrecorded = units.filter(({ row, unit }) => unit.dump === undefined && isLanded(row));
  const without = units.filter(({ unit }) => unit.dump?.dumps === 0);
  // Left out of those still to land: a unit this plan will not land, which is one dropped, deferred or left for later.
  const toLand = units.filter(({ row, unit }) => {
    const state = rowState(row, standing);
    const isOut = state === "dropped" || state === "deferred" || isLeftForLater(row, standing);
    return unit.dump === undefined && !isLanded(row) && !isOut;
  });
  const missing = [
    ...(unrecorded.length === 0
      ? []
      : [Text({ key: `${key}/missing/unrecorded`, text: "not recorded for" }), ...chips(unrecorded)]),
    ...(without.length === 0
      ? []
      : [Text({ key: `${key}/missing/without`, text: "no ABI dump at the merge of" }), ...chips(without)]),
    ...(toLand.length === 0
      ? []
      : [Text({ key: `${key}/missing/to-land`, text: `${counted(toLand.length, "unit")} still to land` })]),
  ];
  return kept([
    Text({
      key: `${key}/lede`,
      text:
        "The classes in the ABI dumps after each unit's merge, in landing order: " +
        `${changed} of ${counted(drawn.length, "unit")} drawn changed a dump.`,
    }),
    ...rows,
    missing.length === 0
      ? undefined
      : lineOf(`${key}/missing`, [Text({ key: `${key}/missing/words`, text: "Not drawn:" }), ...missing]),
  ]);
}
//endregion

//region The inspector
/**
 * A heading and names under it, each a CodeLabel numbered from 1, or the words that stand for none.
 * @param {string} key
 * @param {string} words
 * @param {readonly string[]} names
 * @param {string} [none]  what is said where there is no name; left out, nothing stands for none
 * @returns {Types.GroupElement | undefined}
 */
function namesUnder(key, words, names, none) {
  const empty = none === undefined ? [] : [Text({ key: `${key}/none`, text: none })];
  return headed(
    key,
    words,
    names.length === 0 ? empty : names.map((name, index) => CodeLabel({ key: `${key}/${index + 1}`, text: name })),
  );
}

/**
 * The inspector's entries of the new interfaces and abstract classes drawn: its tiers, what it is, who supplies,
 * takes and returns it, its opt-in gate, its API entry, which chooses that entry, and where the dumps were read.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  dump by dump
 */
export function seamEntries(board) {
  const record = board.weighed?.impact.dump;
  return dumpsOf(board)
    .filter(({ changed }) => changed)
    .flatMap((dump) =>
      dump.seams.map((seam) => {
        const of = dump.path === undefined ? `about/seam-at/${dump.n}` : `about/seam/${keyPart(dump.path)}`;
        const key = `${of}/${keyPart(seam.name)}`;
        const weighed = entryOf(seam, board);
        const gate = gateOf(weighed?.entry);
        const kind = kindWords(seam.kind);
        const chosen = weighed && consequenceKey("api", weighed.n);
        const noGate = `the dump records none${weighed === undefined ? "" : ", and its API entry names none"}`;
        return Object.freeze({
          subject: seamKey(dump.path, dump.n, seam.name),
          text: seam.name,
          children: Object.freeze(
            kept([
              lineOf(`${key}/line`, tierBadges(`${key}/line`, weighed?.entry)),
              Text({
                key: `${key}/words`,
                text:
                  `${kind.charAt(0).toUpperCase()}${kind.slice(1)} new in ${dump.name}, ` +
                  `with ${counted(seam.members, "member")} in the dump.`,
              }),
              namesUnder(
                `${key}/supplied`,
                "Supplied implementations",
                seam.implementations.map(({ isNew, name }) => `${name}${isNew ? " (new)" : ""}`),
                "none in the dump",
              ),
              namesUnder(`${key}/taken`, "Taken by", seam.takenBy, "no member of the dump takes it"),
              namesUnder(`${key}/returned`, "Returned by", seam.returnedBy),
              headed(`${key}/gate`, "Its opt-in gate", [
                Text({
                  key: `${key}/gate/words`,
                  text: gate === undefined ? noGate : `${gate}, as its API entry names it; the dump does not record it`,
                }),
              ]),
              headed(`${key}/entry`, "Its API entry", [
                weighed === undefined || chosen === undefined
                  ? Text({ key: `${key}/entry/none`, text: "no API entry names it" })
                  : Text({
                      key: `${key}/entry/name`,
                      subject: chosen,
                      action: select({ keys: [chosen] }),
                      text: weighed.name,
                    }),
              ]),
              record && readLine(`${key}/read`, record),
            ]),
          ),
        });
      }),
    );
}
//endregion
