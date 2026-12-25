// The preview's page: any valid board-elements/1 document as one HTML file that needs nothing else and fetches nothing.
// It is the seam of the preview: one pure function from a document to a text, the same text for the same document, with
// no time of writing, no path and no version in it.
import { readDocument } from "../elements/reading.js";
import { connectorsHtml } from "./connectors.js";
import { drawBody } from "./draw.js";
import { numberDocument } from "./numbering.js";
import { scriptPolicy, scriptText } from "./script.js";
import { STYLE } from "./style.js";
import { attributeText, textHtml } from "./text.js";

/** @import { Tree } from "../elements/types.js" */

/**
 * What every page of the preview begins with, its first five lines, by which the command knows a file it wrote. It
 * stays as it is, so that a later version still knows an earlier one's file.
 */
export const PAGE_START = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="generator" content="dashboards preview">
`;

// The page's own words over its title, as HTML.
const ABOUT =
  "A preview of a board&#39;s data: each element drawn by its kind alone, and all of it at once. It is no board and " +
  "not how the boards look; only its links and the checkbox below work.";

/**
 * The page of a document: everything the document holds, each element drawn by its kind alone. No string of the
 * document becomes a tag, an attribute's name, a class, a style or a script of it, and it holds no address but the
 * document's own links. Pure: the document is not changed.
 * @param {Tree} document  a document validate gives no problem for; for any other value it may throw, and what it
 *   returns means nothing
 * @returns {string}  HTML, begun by PAGE_START and ended by a line feed
 * @throws {RangeError} for a page longer than the longest string the JavaScript engine makes, which on Node is
 *   buffer.constants.MAX_STRING_LENGTH.
 */
export function previewPage(document) {
  const { placed } = readDocument(document);
  const numbering = numberDocument(document, placed);
  const script = scriptText();
  // The policy stands before the first style and script. It lets the one script run, by its hash, and styles in
  // attributes, which hold numbers alone; and nothing else be run or fetched.
  const policy =
    `default-src 'none'; script-src ${scriptPolicy(script)}; style-src 'unsafe-inline'; ` +
    "base-uri 'none'; form-action 'none'";
  const title = textHtml(document.title);
  const kind = textHtml(document.kind);
  const facts = "Show the kind, key, tone, state and subject of every element";
  const body = `${drawBody(document, numbering)}${connectorsHtml(placed, numbering)}`;
  // The two isolates keep a title's direction inside it, since a title takes no element.
  return `${PAGE_START}<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta http-equiv="x-dns-prefetch-control" content="off">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>\u2068${attributeText(document.title)}\u2069: preview</title>
<style>
${STYLE}</style>
</head>
<body>
<header><p class="said">${ABOUT}</p><h1>${title}</h1><p class="said">Kind of board: ${kind}</p></header>
<input type="checkbox" id="facts"><label for="facts">${facts}</label>
<main id="sheet"><span id="probe" aria-hidden="true"></span>${body}</main>
<script>${script}</script>
</body>
</html>
`;
}
