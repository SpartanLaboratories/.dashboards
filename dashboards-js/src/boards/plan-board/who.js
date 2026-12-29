// The sub-Tab Who feels it of an issue's board: the downstream entries of the consequences on an Orbit round the
// change, each on the track of the kind of party it is, the same entries as a list with what each must do, and the
// release the change takes. Where a downstream entry is recorded the Orbit has its three tracks, an empty one too, so
// that a track is the same one everywhere; where no consequences are recorded, or they hold no downstream entry, a box
// of words stands in the Orbit's place. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Card, Chip, Group, Orbit, Row, Tab, Text } from "../../elements/elements.js";
import { grid } from "../../elements/placements.js";
import { pillOf } from "../looks.js";
import { captionOf, cellOf, headed, kept, lineOf, proseGroup } from "../parts.js";
import { compatPill, effectLook, entryTone, kindTag, needLook, releaseBadge, sourceLine } from "./consequences.js";
import { legendsOf } from "./legends.js";
import { consequenceKey } from "./references.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {Model.WeighedEntry & { readonly entry: Model.Party }} Downstream  a downstream entry, weighed */

/** The tracks of the Orbit, the innermost first, each with the kinds of party that stand on it. */
const TRACKS = Object.freeze(
  /** @type {const} */ ([
    ["systems", ["system"]],
    ["artifacts", ["artifact"]],
    ["others", ["repository", "consumer", "operator"]],
  ]),
);

/**
 * The track an entry stands on: by its kind, the outermost for a kind that is left out or that no table knows.
 * @param {Downstream} weighed
 * @returns {typeof TRACKS[number][0]}
 */
function trackOf({ entry }) {
  const found = TRACKS.find(([, kinds]) => kinds.some((kind) => kind === entry.kind));
  return found?.[0] ?? "others";
}

/** The Legends the sub-Tab asks for. */
const LEGENDS = Object.freeze(["parties", "compatibilities", "systems", "effects", "needs", "release"]);

/**
 * The box of words that stands where there is no downstream entry to draw.
 * @param {string} text  its heading
 * @param {readonly (Types.BoardElement | undefined)[]} children
 * @returns {Types.TabElement}
 */
function noneTab(text, children) {
  return tabOf([Card({ key: "who/none", text, children: kept(children) })]);
}

/**
 * The sub-Tab with its children.
 * @param {readonly Types.BoardElement[]} children
 * @returns {Types.TabElement}
 */
function tabOf(children) {
  return Tab({ key: "tab/as-built/who", text: "Who feels it", children });
}

/**
 * The sub-Tab Who feels it.
 * @param {Model.Board} board
 * @returns {Types.TabElement}  with one Card of words in place of the Orbit where no consequences are recorded, and
 *   where they hold no downstream entry
 */
export function whoFeelsIt(board) {
  const { model, place, weighed } = board;
  if (weighed === undefined) {
    return noneTab("No downstream impact recorded yet.", [
      Text({
        key: "who/none/words",
        text: "Filled from consequences.md when the plan is accepted, as Consequences is.",
      }),
    ]);
  }
  const { impact, release, sections } = weighed;
  /** @type {readonly Downstream[]} */
  const downstream = sections.downstream;
  if (downstream.length === 0) {
    return noneTab("No downstream entry recorded.", [
      proseGroup("who/none/words", impact.none, place),
      sourceLine("who/none/source", "Source", impact.source, board),
    ]);
  }
  /** @param {Downstream} weighed */
  const chosen = ({ n }) => {
    const subject = consequenceKey("downstream", n);
    return { subject, action: select({ keys: [subject] }) };
  };
  const orbit = Orbit({
    key: "who/orbit",
    text: `#${model.issue}`,
    children: TRACKS.map(([track]) =>
      Group({
        key: `who/orbit/${track}`,
        children: downstream
          .filter((one) => trackOf(one) === track)
          .map((one) =>
            Chip({
              key: `who/orbit/${track}/${one.n}`,
              tone: entryTone(one.compat, one.system),
              ...chosen(one),
              text: String(one.n),
            }),
          ),
      }),
    ),
  });
  const badge = releaseBadge("who/release/badge", release);
  const reach = Group({
    key: "who/reach",
    children: kept([
      orbit,
      captionOf(
        "who/tracks",
        "From the change outwards: systems; published artifacts; repositories, consumers, operators.",
      ),
      badge &&
        Group({ key: "who/release", children: kept([badge, proseGroup("who/release/note", release?.note, place)]) }),
    ]),
  });
  const list = Group({
    key: "who/list",
    children: kept([
      ...downstream.map((one) => {
        const key = `who/list/${one.n}`;
        const look = effectLook(one.entry);
        return Row({
          key,
          tone: entryTone(one.compat, one.system),
          ...chosen(one),
          text: `${one.n} · ${one.name}`,
          children: kept([
            cellOf(`${key}/kind`, "Kind", [kindTag(`${key}/kind/tag`, one.entry.kind)]),
            cellOf(`${key}/effect`, "Effect", [
              compatPill(`${key}/effect/compatibility`, one.compat, [look]),
              look && pillOf(`${key}/effect/pill`, look),
            ]),
            cellOf(`${key}/what`, "What it is", [proseGroup(`${key}/what/text`, one.entry.summary, place)]),
          ]),
        });
      }),
      headed(
        "who/needs",
        "What each must do",
        sections.adaptation.map((one) => {
          const key = `who/needs/${one.n}`;
          const look = needLook(one.entry, one.compat);
          return lineOf(key, [
            look && pillOf(`${key}/need`, look),
            Text({ key: `${key}/name`, text: `${one.name}.` }),
            proseGroup(`${key}/text`, one.entry.summary, place),
          ]);
        }),
      ),
    ]),
  });
  const drawn = kept([
    Text({ key: "who/lede", text: "Each party Orbit is a kind of party further from the change." }),
    proseGroup("who/summary", impact.summary, place),
    Group({ key: "who/board", place: grid({ columns: 2 }), children: [reach, list] }),
  ]);
  return tabOf([
    ...drawn,
    ...legendsOf("who/legend", drawn, LEGENDS, {
      board,
      waitsOn: [],
      holds: [],
      systems: downstream.filter(({ compat }) => compat === "compatible").map(({ system }) => system?.slug),
      none: "outside this repository's systems",
      display: "who",
    }),
  ]);
}
