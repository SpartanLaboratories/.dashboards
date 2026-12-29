// The sub-Tab Consequences of an issue's board: what the change does to those outside it, as best known now, in four
// sections of entries, with the ABI dumps before the API changes and, on a tracking issue's board, each unit's own;
// and what an entry says wherever it is drawn: its Pills, Badges and Tags in one line, the release's Badge, the
// inspector's entry of an entry, and a unit's own consequences in its Row's entry. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Badge, Card, Label, Panel, Tab, Tag, Text } from "../../elements/elements.js";
import { known, pillOf } from "../looks.js";
import { captionOf, factGroup, headed, kept, lineOf, proseGroup } from "../parts.js";
import { systemOf, systemTone } from "../systems.js";
import { dumpsPart, mergesPart, seamNamedBy, tierBadges, unitsMerged } from "./dumps.js";
import { disclosed, referenceFact } from "./entry-parts.js";
import { SECTIONS, compatOf, knownRelease, releaseWords } from "./impact.js";
import { legendsOf } from "./legends.js";
import { consequenceKey, referenceOf, rowKey } from "./references.js";
import { changeLines } from "./row-parts.js";
import { runStandingOf } from "./standing.js";
import { API_CHANGES, COMPATIBILITIES, EFFECTS, NEEDS, PARTY_KINDS } from "./states.js";
import { stepTitle } from "./steps.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Look } from "../looks.js" */
/** @import * as Model from "./types.js" */
/** @typedef {keyof Model.Weighed["sections"]} Section  a section of the consequences, by its name */

//region What an entry says
/** What stands for the system of a red or yellow Card that has none. */
const OUTSIDE = "outside the repository's systems";

/**
 * The tone of what stands for an entry: red for a breaking one, yellow for one worth noting, else its system's.
 * @param {Model.Compatibility} compat
 * @param {Model.PlanSystem | undefined} system
 * @returns {Types.Tone}
 */
export function entryTone(compat, system) {
  return compat === "compatible" ? systemTone(system) : COMPATIBILITIES[compat].tone;
}

/**
 * The Pill of a compatibility, only where none of the entry's own looks has its tone.
 * @param {string} key
 * @param {Model.Compatibility} compat
 * @param {readonly (Look | undefined)[]} looks  the looks of the entry's own Pills
 * @returns {Types.PillElement | undefined}  undefined for a compatible entry, which has no look
 */
export function compatPill(key, compat, looks) {
  if (compat === "compatible") {
    return undefined;
  }
  const look = COMPATIBILITIES[compat];
  return looks.some((own) => own?.tone === look.tone) ? undefined : pillOf(key, look);
}

/**
 * The look of a downstream effect.
 * @param {Model.Party} entry
 * @returns {Look | undefined}  undefined for an effect that is left out, and for one no table knows
 */
export function effectLook({ effect }) {
  const name = known(EFFECTS, effect);
  return name === undefined ? undefined : EFFECTS[name];
}

/**
 * The look of what a party must change: a required change reads as one that breaks where the entry is breaking.
 * @param {Model.Adaptation} entry
 * @param {Model.Compatibility} compat  the entry's
 * @returns {Look | undefined}  undefined for a need that is left out, for one no table knows, and for breaking, which
 *   is a look of the board and no name of the data
 */
export function needLook({ need }, compat) {
  const name = known(NEEDS, need);
  if (name === undefined || name === "breaking") {
    return undefined;
  }
  return name === "required" && compat === "breaking" ? NEEDS.breaking : NEEDS[name];
}

/**
 * The look of an API change: a removal that no released version had reads as one that breaks nothing.
 * @param {Model.ApiChange} entry
 * @param {Model.Release | undefined} release  the release the consequences ask for, as the data gives it
 * @returns {Look | undefined}  undefined for none, and for a change no table knows, unreleased among them
 */
function changeLook({ change }, release) {
  const name = known(API_CHANGES, change);
  if (name === undefined || name === "unreleased") {
    return undefined;
  }
  const neverReleased = release !== undefined && (release.unreleased || release.first !== undefined);
  return name === "removed" && neverReleased ? API_CHANGES.unreleased : API_CHANGES[name];
}

/**
 * The Tag of a party's kind.
 * @param {string} key
 * @param {string | undefined} kind
 * @returns {Types.TagElement | undefined}  undefined for none, and for a kind no table knows
 */
export function kindTag(key, kind) {
  const name = known(PARTY_KINDS, kind);
  return name === undefined ? undefined : Tag({ key, text: PARTY_KINDS[name] });
}

/**
 * The Tag of the system of a red or yellow Card.
 * @param {string} key
 * @param {Model.PlanSystem | undefined} system
 * @returns {Types.TagElement}
 */
function systemTag(key, system) {
  return Tag({ key, text: system?.name ?? system?.slug ?? OUTSIDE });
}

/**
 * What an entry of the consequences says in one line, wherever it is drawn: the Pill of its compatibility, only where
 * none of its own Pills has that tone; of a downstream entry the Tag of its kind and the Pill of its effect, of an
 * adaptation the Pill of its need, of an API entry the Pill of its change and the two Badges of its tiers; and, of a
 * breaking or notable entry that is no step, its system as a Tag.
 * @param {string} key  the line's, which the parts stand below
 * @param {Model.WeighedEntry} weighed
 * @param {Model.Board} board  it gives the release, by which a removal is read, and the new interface an entry names
 * @returns {readonly Types.BoardElement[]}
 */
export function entryPills(key, weighed, board) {
  const { compat, entry, section, system } = weighed;
  /** @type {Readonly<Record<Section, readonly [string, Look | undefined]>>} */
  const own = {
    downstream: ["effect", effectLook(entry)],
    adaptation: ["need", needLook(entry, compat)],
    api: ["change", changeLook(entry, board.weighed?.impact.release)],
    conversion: ["step", undefined],
  };
  const [name, look] = own[section];
  return kept([
    compatPill(`${key}/compatibility`, compat, [look]),
    section === "downstream" ? kindTag(`${key}/kind`, /** @type {Model.Party} */ (entry).kind) : undefined,
    look && pillOf(`${key}/${name}`, look),
    ...(section === "api" ? tierBadges(key, entry, seamNamedBy(weighed, board)) : []),
    compat === "compatible" || section === "conversion" ? undefined : systemTag(`${key}/system`, system),
  ]);
}

/**
 * The Badge of a release, one form wherever the board draws it.
 * @param {string} key
 * @param {Model.Weighed["release"]} release
 * @param {boolean} [short]  whether a new, unreleased one says so in two words
 * @returns {Types.BadgeElement | undefined}  undefined for no release
 */
export function releaseBadge(key, release, short = false) {
  const words = releaseWords(release, short);
  return words === undefined ? undefined : Badge({ key, text: `version · ${words}` });
}
//endregion

//region The box of words
/**
 * The word for a source and where the consequences are from, or that it is not stated.
 * @param {string} key
 * @param {string} words  the word before the reference
 * @param {string | undefined} source
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
export function sourceLine(key, words, source, { refs }) {
  const reference = referenceOf(`${key}/ref`, source, refs);
  return lineOf(key, [
    Text({ key: `${key}/label`, text: words }),
    ...(reference.length === 0 ? [Text({ key: `${key}/ref`, text: "not stated" })] : reference),
  ]);
}

/**
 * The box of words that says there are no consequences to draw: none recorded yet; or, of those recorded, that the
 * data says there are none, that no version moves, or that the four lists are empty.
 * @param {Model.Board} board
 * @returns {Types.CardElement | undefined}  undefined where an entry stands, a version may move and the
 *   data does not say there are none
 */
function noneBox(board) {
  const { model, place, standing, weighed } = board;
  const key = "consequences/none";
  if (weighed === undefined) {
    const { context } = runStandingOf(model.run, standing.landed || standing.stopped);
    const at =
      standing.step === undefined || standing.notStarted ? "" : ` (the run is at ${stepTitle(standing.step, context)})`;
    return Card({
      key,
      text: "No downstream impact recorded yet.",
      children: [
        Text({ key: `${key}/source`, text: `Source: nothing written so far${at}.` }),
        Text({
          key: `${key}/words`,
          text:
            "This Tab is filled from consequences.md, and plan.md where it states API or migration facts, when the " +
            "plan is accepted, and reconciled from final-implementation.md at the landing.",
        }),
      ],
    });
  }
  const { impact, movesNothing, sections } = weighed;
  const isEmpty = Object.values(sections).every((entries) => entries.length === 0);
  if (impact.none === undefined && !movesNothing && !isEmpty) {
    return undefined;
  }
  return Card({
    key,
    text: "No downstream impact recorded.",
    children: kept([
      proseGroup(`${key}/none`, impact.none, place),
      movesNothing
        ? Text({
            key: `${key}/version`,
            text:
              "No downstream effect, so no version moves: a version moves only when a consumer of a published " +
              "artifact would see a difference.",
          })
        : undefined,
      sourceLine(`${key}/source`, "Source:", impact.source, board),
    ]),
  });
}
//endregion

//region The sections and the units
/**
 * What an entry says in sentences: a step what is done, any other its summary.
 * @param {Model.WeighedEntry} weighed
 * @returns {string | undefined}
 */
function textOf({ entry, section }) {
  return section === "conversion" ? /** @type {Model.Migration} */ (entry).what : entry.summary;
}

/**
 * An entry of the consequences as a Card, which chooses it.
 * @param {Model.WeighedEntry} weighed
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function entryCard(weighed, board) {
  const { compat, entry, n, name, section, system } = weighed;
  const key = `consequences/${section}/${n}`;
  const subject = consequenceKey(section, n);
  return Card({
    key,
    tone: entryTone(compat, system),
    subject,
    action: select({ keys: [subject] }),
    text: name,
    children: kept([
      lineOf(`${key}/line`, entryPills(`${key}/line`, weighed, board)),
      proseGroup(`${key}/text`, textOf(weighed), board.place),
      referenceFact(`${key}/link`, "detail", entry.link, board),
    ]),
  });
}

/**
 * A section of the consequences as a Panel: its question, what stands before its entries, and a Card per entry, or
 * that none is recorded.
 * @param {Section} section
 * @param {Model.Weighed} weighed
 * @param {Model.Board} board
 * @returns {Types.PanelElement}
 */
function sectionPanel(section, weighed, board) {
  const key = `consequences/${section}`;
  const entries = weighed.sections[section];
  const { question, title } = SECTIONS[section];
  const before =
    section !== "api"
      ? []
      : board.model.tracking
        ? mergesPart("consequences/merges", board)
        : dumpsPart("consequences/dumps", board);
  return Panel({
    key,
    text: `${title} · ${entries.length}`,
    children: kept([
      captionOf(`${key}/question`, question),
      ...before,
      ...(entries.length === 0
        ? [Text({ key: `${key}/none`, text: "None recorded." })]
        : entries.map((entry) => entryCard(entry, board))),
    ]),
  });
}

/**
 * How compatible a unit's own consequences are: by what the data says of them alone.
 * @param {Model.UnitImpact | undefined} entry
 * @returns {Model.Compatibility}
 */
function unitCompat(entry) {
  return compatOf("compatible", entry?.compat);
}

/**
 * The units of a tracking issue's board, each with its own consequences in a sentence or two.
 * @param {Model.Board} board
 * @returns {Types.PanelElement | undefined}  undefined on a board that is no tracking issue's
 */
function unitsPanel(board) {
  const { model, place, weighed } = board;
  if (!model.tracking) {
    return undefined;
  }
  const key = "consequences/units";
  const rows = model.rows.flatMap((row) => (row.unit === undefined ? [] : [{ row, unit: row.unit }]));
  const recorded = rows.filter(({ row }) => weighed?.units.has(row.id)).length;
  return Panel({
    key,
    text: `Units · ${recorded} of ${rows.length} recorded`,
    children: kept([
      captionOf(`${key}/question`, "Each unit's own impact in a sentence or two; its board holds the rest."),
      ...(rows.length === 0
        ? [Text({ key: `${key}/none`, text: "No units yet: they appear when the architecture is signed off." })]
        : rows.map(({ row, unit }) => {
            const at = `${key}/unit/${row.id}`;
            const entry = weighed?.units.get(row.id);
            const compat = unitCompat(entry);
            const system = systemOf(model, row.system);
            const subject = rowKey(row, place);
            return Card({
              key: at,
              tone: entryTone(compat, system),
              subject,
              action: select({ keys: [subject] }),
              text: `${unit.n === undefined ? "" : `${unit.n}. `}${unit.slug ?? row.id}`,
              children: kept([
                lineOf(`${at}/line`, [
                  compatPill(`${at}/line/compatibility`, compat, []),
                  releaseBadge(`${at}/line/release`, knownRelease(entry?.release), true),
                  compat === "compatible" ? undefined : systemTag(`${at}/line/system`, system),
                ]),
                entry === undefined
                  ? Text({
                      key: `${at}/text`,
                      text: "Not recorded yet: summarised from the unit's own impact once its plan is accepted.",
                    })
                  : proseGroup(`${at}/text`, entry.summary, place),
                factGroup(`${at}/versions`, "versions", [proseGroup(`${at}/versions/text`, unit.versions, place)]),
                referenceFact(`${at}/link`, "detail", entry?.link, board),
              ]),
            });
          })),
    ]),
  });
}
//endregion

//region The Tab
/** The Legends the sub-Tab asks for. */
const LEGENDS = Object.freeze([
  "compatibilities",
  "systems",
  "effects",
  "needs",
  "changes",
  "release",
  "tiers",
  "dumps",
  "seams",
  "merges",
]);

/** The sections' names, in their order. */
const SECTION_NAMES = /** @type {readonly Section[]} */ (Object.freeze(Object.keys(SECTIONS)));

/**
 * The slugs of the systems the sub-Tab draws in their colours: those of the compatible entries and units, of the units
 * whose merges are drawn, and of the new interfaces' API entries; undefined for what has none.
 * @param {Model.Board} board
 * @returns {readonly (string | undefined)[]}
 */
function systemsDrawn(board) {
  const { model, weighed } = board;
  const entries = weighed === undefined ? [] : SECTION_NAMES.flatMap((section) => weighed.sections[section]);
  const ofUnits = model.tracking
    ? model.rows.filter((row) => row.unit !== undefined && unitCompat(weighed?.units.get(row.id)) === "compatible")
    : [];
  return [
    ...entries.filter(({ compat }) => compat === "compatible").map(({ system }) => system?.slug),
    ...ofUnits.map(({ system }) => system),
    ...unitsMerged(board).map(({ row }) => row.system),
    // A new interface stands in the colour of its API entry's system, whatever that entry's compatibility.
    ...entries.filter((entry) => seamNamedBy(entry, board) !== undefined).flatMap(({ system }) => system?.slug ?? []),
  ];
}

/**
 * The sub-Tab Consequences.
 * @param {Model.Board} board
 * @returns {Types.TabElement}
 */
export function consequencesTab(board) {
  const { place, weighed } = board;
  const { impact, release } = weighed ?? {};
  const drawn = kept([
    Text({
      key: "consequences/lede",
      text: "The change's impact as best known now. How it differed from the plan is under Final state.",
    }),
    lineOf("consequences/head", [
      releaseBadge("consequences/head/release", release),
      proseGroup("consequences/head/note", release?.note, place),
      referenceFact("consequences/head/source", "source", impact?.source, board),
      referenceFact("consequences/head/link", "detail", impact?.link, board),
    ]),
    proseGroup("consequences/summary", impact?.summary, place),
    noneBox(board),
    ...(weighed === undefined ? [] : SECTION_NAMES.map((section) => sectionPanel(section, weighed, board))),
    unitsPanel(board),
  ]);
  return Tab({
    key: "tab/as-built/consequences",
    text: "Consequences",
    children: [
      ...drawn,
      ...legendsOf("consequences/legend", drawn, LEGENDS, {
        board,
        waitsOn: [],
        holds: [],
        systems: systemsDrawn(board),
        none: "outside this repository's systems",
        display: "consequences",
      }),
    ],
  });
}
//endregion

//region The inspector
/**
 * The inspector's entries of the entries of the consequences, section by section: its section, what it says in one
 * line and in sentences, its system, where the consequences and its detail are from, and the changes that name it.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  none where the board records no consequences
 */
export function consequenceEntries(board) {
  const { place, weighed } = board;
  if (weighed === undefined) {
    return [];
  }
  return SECTION_NAMES.flatMap((section) =>
    weighed.sections[section].map((one) => {
      const key = `about/consequence/${section}/${one.n}`;
      const changes = weighed.changes.filter(({ entry }) => entry === one).map(({ change }) => change);
      const { system } = one;
      return Object.freeze({
        subject: consequenceKey(section, one.n),
        text: one.name,
        children: Object.freeze(
          kept([
            captionOf(`${key}/section`, SECTIONS[section].title),
            lineOf(`${key}/line`, entryPills(`${key}/line`, one, board)),
            proseGroup(`${key}/text`, textOf(one), place),
            section === "conversion"
              ? undefined
              : factGroup(`${key}/system`, "system", [
                  Label({
                    key: `${key}/system/name`,
                    tone: systemTone(system),
                    text: system?.name ?? system?.slug ?? "outside this repository's systems",
                  }),
                ]),
            referenceFact(`${key}/source`, "source", weighed.impact.source, board),
            referenceFact(`${key}/link`, "detail", one.entry.link, board),
            headed(`${key}/changes`, "Changed since the plan", changeLines(`${key}/changes`, changes, board)),
          ]),
        ),
      });
    }),
  );
}

/**
 * A unit's own consequences, in its Row's entry on a tracking issue's board that records consequences: its summary,
 * or that it is not recorded yet, the release it takes, its versions in the architecture, and where they are from.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement | undefined}  undefined for a Row that is no unit, on an issue's board, and where
 *   the board records no consequences
 */
export function unitConsequence(key, row, board) {
  const { model, place, weighed } = board;
  if (!model.tracking || weighed === undefined || row.unit === undefined) {
    return undefined;
  }
  const entry = weighed.units.get(row.id);
  const words = releaseWords(knownRelease(entry?.release), false);
  return disclosed(key, "Its consequences", [
    proseGroup(`${key}/text`, entry?.summary, place) ?? Text({ key: `${key}/text`, text: "Not recorded yet." }),
    words === undefined
      ? undefined
      : factGroup(`${key}/version`, "version", [Text({ key: `${key}/version/words`, text: words })]),
    factGroup(`${key}/versions`, "versions in the architecture", [
      proseGroup(`${key}/versions/text`, row.unit.versions, place),
    ]),
    referenceFact(`${key}/source`, "source", entry?.source, board),
    referenceFact(`${key}/link`, "detail", entry?.link, board),
  ]);
}
//endregion
