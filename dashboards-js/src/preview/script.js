// The text of the page's script, taken from the function that is the script, and the policy that lets a page run it and
// nothing else. The function stands in a module of its own, page-script.js, and is written once: Node runs it in the
// tests, and the page carries its source text.
import { createHash } from "node:crypto";
import { pageScript } from "./page-script.js";

/**
 * The page's script, for a classic script element at the end of the body: it runs pageScript's draw with the page's
 * window. Its line ends are line feeds, whatever those of the module's file, since a browser reads a carriage return as
 * a line feed and would then take the text for another than the policy's. Pure.
 * @returns {string}
 */
export function scriptText() {
  return `"use strict";\n(${pageScript})().draw(globalThis);\n`.replaceAll("\r", "");
}

/**
 * The source of a script-src policy that lets one script run, by the SHA-256 of its text. Pure.
 * @param {string} text  the script's text, exactly as it stands in the page
 * @returns {string}  in its single quotes
 */
export function scriptPolicy(text) {
  return `'sha256-${createHash("sha256").update(text, "utf8").digest("base64")}'`;
}
