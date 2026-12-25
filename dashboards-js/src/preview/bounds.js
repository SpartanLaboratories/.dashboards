// The bounds that keep any valid document drawable: how deep, how far and how many the preview draws to measure. All
// are the preview's own choice, not the contract's: a document past one is still drawn, and says so in words where
// something is not to measure. Constants alone.

/**
 * The most levels of elements drawn one in another; what stands deeper is drawn apart. A level is at most four HTML
 * elements, and past 512 of those one in another the browsers differ, drawing the rest out of place or not at all.
 */
export const LEVELS = 64;

/**
 * The farthest place, size or point drawn to measure, in CSS pixels: a round number well inside the browsers' own
 * limits, the lowest of which is about 16.7 million.
 */
export const FAR = 100_000;

/**
 * The most columns of a grid and empty slots of a SlotBar drawn, and the most items, and tracks, of an Orbit drawn as
 * circles. A round number: the radius of a circle grows with the items on it.
 */
export const MANY = 100;

/**
 * An Orbit that stands in this many others, or more, is listed: each Orbit goes round the whole of those in it, so each
 * multiplies the page.
 */
export const NEST = 3;

/** The most characters, counted as code points, of a name in a link and of a Tracer's text beside its end. */
export const NAME = 60;

/**
 * The highest number of a lane between one pair of ends, the first being 0. The page's script keeps room beside each
 * end for an arc in the last one.
 */
export const LANES = 4;

/** The most steps a ring stands out from its element. */
export const RINGS = 5;
