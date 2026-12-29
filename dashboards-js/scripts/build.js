// Makes the package's one built file, dist/dashboards-js.cjs, from the source, with Node alone and nothing installed:
//
//   node scripts/build.js
//
// It writes the file anew each time, once its text is known to compile, and says its size and its SHA-256.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";
import { builtFile } from "./built-file.js";

const PACKAGE = new URL("../", import.meta.url);
const PATH = "dist/dashboards-js.cjs";
const out = new URL(PATH, PACKAGE);

const text = builtFile((path) => readFileSync(new URL(path, PACKAGE), "utf8"));
// Compiled and not run: a text that is no script, as one with an import left in it, throws here, before anything is
// written.
new Script(text, { filename: fileURLToPath(out) });
mkdirSync(new URL("./", out), { recursive: true });
writeFileSync(out, text);
const hash = createHash("sha256").update(text).digest("hex");
console.log(`wrote ${PATH}: ${Buffer.byteLength(text)} bytes, SHA-256 ${hash}`);
