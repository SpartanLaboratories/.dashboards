// What waits on what among the nodes a board makes: each node round a centre on tracks by its longest chain of waits,
// the same as a list, and the Legend of what the tracks drew. Waits that form a loop end where the rounds of the
// reading do. A board makes a node for each thing that waits or is waited on, and may put more in one than is read
// here. Every function here is pure.
import { select } from "../elements/actions.js";
import { Chip, Group, Orbit, Row, Text } from "../elements/elements.js";
import { Arrow } from "../elements/marks.js";
import { cellOf, kept, legendEntry, legendOf, sampleBox } from "./parts.js";
import { byCodeUnits } from "./reading.js";
import { counted } from "./words.js";

/** @import { BoardElement, State, Tone } from "../elements/types.js" */

//region The waits
/**
 * How the nodes of one class are drawn, and what the Legend says of them: planned, for a class drawn dashed.
 * @typedef {{
 *   readonly name: string;
 *   readonly tone: Tone;
 *   readonly planned?: true;
 *   readonly words: string;
 * }} WaitClass
 */
/**
 * A node among the waits: key, its selection key; identity, what its elements' keys hold; label, the text of its Chip;
 * order, its place among the nodes; look, how it is drawn; and waitsOn, the keys of the nodes it waits on.
 * @typedef {{
 *   readonly key: string;
 *   readonly identity: string;
 *   readonly label: string;
 *   readonly order: number;
 *   readonly look: WaitClass;
 *   readonly waitsOn: readonly string[];
 * }} WaitNode
 */
/**
 * The waits among some nodes: nodes, each by its key; up, the nodes that wait on one, in the nodes' order; and
 * compare, that order.
 * @template {WaitNode} [N=WaitNode]
 * @typedef {{
 *   readonly nodes: ReadonlyMap<string, N>;
 *   readonly up: ReadonlyMap<string, readonly N[]>;
 *   readonly compare: (first: WaitNode, second: WaitNode) => number;
 * }} WaitsGraph
 */
/**
 * What waits on a node: dist, how many waits away each node stands, the node itself at 0; via, the node each waits
 * through; deepest, the most waits away; count, how many nodes wait; and loop, whether the nodes that wait on it form
 * a loop among themselves, so that the distances are no longest chains. A loop through the node itself ends at it and
 * is not told.
 * @typedef {{
 *   readonly dist: ReadonlyMap<string, number>;
 *   readonly via: ReadonlyMap<string, string>;
 *   readonly deepest: number;
 *   readonly count: number;
 *   readonly loop: boolean;
 * }} Reach
 */

/**
 * The order of the nodes: by their order, then by the code units of their keys.
 * @param {WaitNode} first
 * @param {WaitNode} second
 * @returns {number}
 */
function compare(first, second) {
  return first.order - second.order || byCodeUnits(first.key, second.key);
}

/**
 * What waits on what among some nodes.
 * @template {WaitNode} N
 * @param {readonly N[]} nodes  each once by its key; of two with one key the first stands
 * @returns {WaitsGraph<N>}  up holds, by a node's key, the nodes whose waitsOn names it, each once and itself left
 *   out; a name no node has is held there too, and drawn by no one
 */
export function waitsGraph(nodes) {
  /** @type {Map<string, N>} */
  const byKey = new Map();
  for (const node of nodes) {
    if (!byKey.has(node.key)) {
      byKey.set(node.key, node);
    }
  }
  /** @type {Map<string, N[]>} */
  const up = new Map();
  for (const waiting of byKey.values()) {
    for (const key of new Set(waiting.waitsOn)) {
      if (key !== waiting.key) {
        up.set(key, [...(up.get(key) ?? []), waiting]);
      }
    }
  }
  up.forEach((waiting) => waiting.sort(compare));
  return { nodes: byKey, up, compare };
}

/**
 * What waits on a node, directly or through others.
 * @param {WaitsGraph} args  the waits, which gives up
 * @param {string} centre  the node's key
 * @returns {Reach}  each waiting node's distance from it and the node it is reached through, the greatest distance,
 *   how many wait, and whether the nodes that wait on it form a loop among themselves; a loop through the centre ends
 *   at it and is not told
 */
export function reach({ up }, centre) {
  const seen = new Set([centre]);
  // A Set gives what is added to it while it is walked, so this is the walk breadth first.
  for (const key of seen) {
    up.get(key)?.forEach((waiting) => seen.add(waiting.key));
  }
  const dist = new Map([[centre, 0]]);
  /** @type {Map<string, string>} */
  const via = new Map();
  let changed = true;
  // Without a loop the longest chain settles each distance within as many rounds as there are nodes, and one more
  // round changes nothing; with one the distances grow for ever, so the rounds end there.
  for (let round = 0; changed && round <= seen.size; round += 1) {
    changed = false;
    for (const key of seen) {
      const from = dist.get(key);
      if (from === undefined) {
        continue;
      }
      for (const { key: waiting } of up.get(key) ?? []) {
        if (waiting !== centre && (dist.get(waiting) ?? 0) <= from) {
          dist.set(waiting, from + 1);
          via.set(waiting, key);
          changed = true;
        }
      }
    }
  }
  const deepest = [...dist.values()].reduce((most, distance) => Math.max(most, distance), 0);
  return { dist, via, deepest, count: dist.size - 1, loop: changed };
}

/**
 * The nodes round a centre, track by track, the nearest first. Those of a track stand by the place of the node each
 * waits through on its own track, then in the nodes' order.
 * @template {WaitNode} N
 * @param {WaitsGraph<N>} args  the waits, which gives nodes and compare
 * @param {Reach} moreArgs  what waits on the centre, which gives dist, via and deepest
 * @returns {readonly (readonly [number, readonly N[]])[]}  each distance that holds a node, with its nodes
 */
export function tracksOf({ nodes, compare: inOrder }, { dist, via, deepest }) {
  /** @type {Map<number, N[]>} */
  const byDistance = new Map();
  for (const [key, distance] of dist) {
    const node = nodes.get(key);
    if (node !== undefined && distance > 0) {
      byDistance.set(distance, [...(byDistance.get(distance) ?? []), node]);
    }
  }
  // Where each node stands on its track, as a share of the track: the first number of the second.
  /** @type {Map<string, readonly [number, number]>} */
  const places = new Map();
  // A node that waits on the centre itself takes the middle of the track, 1 of 2: the centre has no place on one.
  /**
   * @param {WaitNode} args  the node, which gives key
   * @returns {readonly [number, number]}
   */
  const through = ({ key }) => places.get(via.get(key) ?? "") ?? [1, 2];
  /** @type {(readonly [number, readonly N[]])[]} */
  const tracks = [];
  for (let distance = 1; distance <= deepest; distance += 1) {
    const track = byDistance.get(distance);
    if (track !== undefined) {
      track.sort((a, b) => {
        const [first, ofFirst] = through(a);
        const [second, ofSecond] = through(b);
        // The two shares compared in whole numbers, each multiplied by the other's second.
        return first * ofSecond - second * ofFirst || inOrder(a, b);
      });
      track.forEach(({ key }, index) => places.set(key, [index + 1, track.length + 1]));
      tracks.push([distance, track]);
    }
  }
  return tracks;
}
//endregion

//region The elements
/**
 * The tone and the state of a class, as an element's fields.
 * @param {WaitClass} args  the class, which gives tone and planned
 * @returns {{ readonly tone: Tone; readonly state?: State }}
 */
function lookOf({ tone, planned }) {
  return { tone, ...(planned === true ? { state: "planned" } : {}) };
}

/**
 * What waits on a node, round it on tracks by the longest chain of waits.
 * @param {string} key  the key the Orbit stands below, as orbit
 * @param {WaitsGraph} graph
 * @param {WaitNode} node  the centre, which chooses its key
 * @param {Reach} reached  what waits on it
 * @returns {BoardElement}  the Orbit: a Group per track, the nearest first, the distance the last part of its key; in
 *   it a Chip per node, with an Arrow to each node that waits through it
 */
export function waitsOrbit(key, graph, node, reached) {
  const orbit = `${key}/orbit`;
  const tracks = tracksOf(graph, reached);
  /** @type {Map<string, WaitNode[]>} */
  const arrows = new Map();
  for (const waiting of tracks.flatMap(([, track]) => track)) {
    const through = reached.via.get(waiting.key);
    if (through !== undefined && through !== node.key) {
      arrows.set(through, [...(arrows.get(through) ?? []), waiting]);
    }
  }
  /** @param {WaitNode} args  the node, which gives identity */
  const chipKey = ({ identity }) => `${orbit}/${identity}`;
  /** @param {WaitNode} waiting */
  const chipOf = (waiting) => {
    const marks = (arrows.get(waiting.key) ?? []).map((next) => Arrow({ to: chipKey(next) }));
    return Chip({
      key: chipKey(waiting),
      ...lookOf(waiting.look),
      subject: waiting.key,
      ...(marks.length === 0 ? {} : { marks }),
      action: select({ keys: [waiting.key] }),
      text: waiting.label,
    });
  };
  return Orbit({
    key: orbit,
    subject: node.key,
    action: select({ keys: [node.key] }),
    text: node.label,
    children: tracks.map(([distance, track]) => Group({ key: `${orbit}/${distance}`, children: track.map(chipOf) })),
  });
}

/**
 * What waits on a node as a list, the nearest first, each with how it waits.
 * @template {WaitNode} N
 * @param {string} key  the key the Rows stand below, as list/<identity>
 * @param {WaitsGraph<N>} graph
 * @param {N} node  the centre
 * @param {Reach} reached  what waits on it
 * @param {(node: N) => { readonly name: string; readonly state: string }} wordsOf  what a Row names a node by, and
 *   its state in words
 * @returns {readonly BoardElement[]}  a Row per node, those of a track in the nodes' order
 */
export function waitsList(key, graph, node, reached, wordsOf) {
  const { dist, via } = reached;
  return tracksOf(graph, reached)
    .flatMap(([, track]) => track.toSorted(graph.compare))
    .map((waiting) => {
      const row = `${key}/list/${waiting.identity}`;
      const distance = dist.get(waiting.key) ?? 0;
      const through = via.get(waiting.key) ?? node.key;
      const passing = through === node.key ? "" : ` · via ${graph.nodes.get(through)?.label ?? through}`;
      const waits =
        distance === 1
          ? `waits on ${node.label} directly`
          : `${counted(distance, "wait")} from ${node.label}${passing}`;
      const { name, state } = wordsOf(waiting);
      return Row({
        key: row,
        ...lookOf(waiting.look),
        subject: waiting.key,
        action: select({ keys: [waiting.key] }),
        text: name,
        children: kept([
          cellOf(`${row}/state`, "State", [Text({ key: `${row}/state/word`, text: state })]),
          cellOf(`${row}/waits`, "Waits", [Text({ key: `${row}/waits/words`, text: waits })]),
        ]),
      });
    });
}

/**
 * The Legend of an Orbit of waits: its centre, its tracks and the classes drawn.
 * @param {string} key  the Legend's
 * @param {readonly WaitClass[]} classes  the board's, in the order the Legend lists them
 * @param {readonly WaitNode[]} drawn  the nodes that stand on a track
 * @param {string} centre  what the Legend says of the centre
 * @returns {BoardElement | undefined}  an entry for each class that a drawn node's look names
 */
export function waitsLegend(key, classes, drawn, centre) {
  const names = new Set(drawn.map(({ look }) => look.name));
  const rings =
    "round it: what waits on it that many waits away, by its longest chain of waits; nearer first";
  return legendOf(key, undefined, [
    legendEntry(`${key}/centre`, [sampleBox(`${key}/centre/sample`, "neutral", { corners: "round" })], centre),
    legendEntry(`${key}/rings`, [], rings),
    ...classes
      .filter(({ name }) => names.has(name))
      .map((shown) => {
        const { tone, ...state } = lookOf(shown);
        const entry = `${key}/${shown.name}`;
        return legendEntry(entry, [sampleBox(`${entry}/sample`, tone, state)], shown.words);
      }),
  ]);
}
//endregion
