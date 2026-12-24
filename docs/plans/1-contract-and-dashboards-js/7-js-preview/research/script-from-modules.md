# The page's script, written once and tested without a browser

## Question

How should `dashboards-js` hold the code of the preview page's one inline script, so that the functions the page runs
are the ones the type check reads and Node's tests run, and so that the code still reaches the page once the package is
one built file?

An answer must meet these: plain JavaScript in ES modules on Node 22.12 or newer; no run-time dependency, no build
step, no added package; TypeScript 7.1.2 over JSDoc with the current settings and no DOM library; the arithmetic tested
as pure functions, and the rest tested in Node against a stand-in for the page on the very text that stands in the
page; no browser and no DOM library in any test; the same script text on every machine for the same version.

## Bottom line

- Write the whole script as **one exported function in a module that holds nothing else**, with every helper nested in
  it, and put it into the page by its own source text: `"use strict";\n(${pageScript})().draw(globalThis);\n`, line
  ends normalized to LF, as a **classic** inline script at the end of the body.
- Calling `pageScript()` gives the tests the pure functions, with no second copy. A test takes the script out of the
  drawn page and runs it with `node:vm` against a plain-object stand-in. No DOM library and no flag is needed.
- The browser's members are typed by a small JSDoc `@typedef` of the script's own, reached through a parameter. Never
  add `/// <reference lib="dom" />`: in TypeScript 7.1.2 it gives the whole program the DOM's names.
- The type check does **not** catch a module-level name that the function uses, and neither does a test of the pure
  functions. A test that the module's code is exactly `pageScript`'s source text does.
- Function source text is what tools rewrite: esbuild's `keepNames` (`__name`), lowering helpers and Istanbul counters
  all produce `ReferenceError` in the page. The built file must be checked by running the script taken from a page it
  draws, and by comparing that script with the package's.

## Findings

### What `Function.prototype.toString` guarantees

1. For a function made from ECMAScript source it returns that function's `[[SourceText]]`, the source text matched by
   its production, provided the host has the source (the default).
   *Established consensus* (specification). [ECMA-262, es2026][tostring].
2. What the production covers, and what it therefore leaves out. *Established consensus* from
   [ECMA-262 es2026][tostring]; each row also run on Node 24.19.0.

   | Written as | Returned text | Note |
   |---|---|---|
   | `export function f() {}` | `function f() {}` | no `export`, no JSDoc above it; comments inside are kept |
   | `export async function f() {}` | `async function f() {}` | `async` is part of the production |
   | `export default function () {}` | `function () {}` | no name |
   | `const f = (a) => a;` | `(a) => a` | no name, no `const f =` |
   | method `m(a) {}`, `async m() {}` | `m(a) {}`, `async m() {}` | not valid alone: `(m(a) {})` is a `SyntaxError` |
   | `static s() {}`, `get g() {}` | `s() {}`, `get g() {}` | `static` is dropped |
   | `["a" + "b"]() {}` | `["a" + "b"]() {}` | the computed key is kept as written |
   | bound and built-in functions | `function () { [native code] }` | no source at all |

3. Line ends are those of the file. A copy of a module with CRLF line ends returned `\r\n` inside the text (Node
   24.19.0). The specification requires no normalization of source text. *Established consensus* plus a run.
4. V8 coverage (`node --test --experimental-test-coverage`) left the text unchanged (run, Node 24.19.0). Source
   instrumentation does not (finding 7).

### What breaks a function sent as its source

5. A name from the module or an import. The text carries no closure, so the page throws `ReferenceError`. The type
   check accepts such a function, since the name is in scope in the module: a module constant used inside the function
   passed `tsc` and failed only when the text ran (run, TypeScript 7.1.2).
6. Bundler and transpiler helpers. esbuild documents that taking a function's `toString()` and evaluating it elsewhere
   is unsupported, because its helpers (`__pow`, async lowering, `keepNames`' `__name`) stand at the top of the file.
   *Established consensus*: [esbuild, the value of toString()][es-tostring] (esbuild 0.28.2 current);
   [esbuild#1438][es1438]; [tsx#113][tsx113] (open); [next-themes#370][nt370] (open, 2025-10).
7. Coverage instrumentation. Istanbul puts a module-scoped `cov_…` counter into every function, so the text throws
   `ReferenceError` in another realm, `node:vm` included. *Common practice* (issue reports):
   [rstest#1543][rstest1543], 2026-07.
8. TypeScript's and SWC's lowering. Both can insert helper functions for down-levelled syntax, at the top of the file or
   as imports ([TypeScript `importHelpers`][tshelpers], [SWC `externalHelpers`][swc]). *Established consensus*. This
   package emits nothing, so it matters only to a build or a consumer that transpiles it.
9. Renaming and minifying. A bundler renames bindings to avoid collisions and to shorten them
   ([esbuild, keep names][es-keep]). Names declared inside one function are renamed consistently within its text; a
   name written into a string outside it (`".draw("`, a global's name) is not. Property names survive unless property
   mangling is asked for. *Inference* from the documented behaviour.
10. Tree-shaking. Rollup drops object-literal properties that it finds unused ([rollup#6809][rollup6809], which fixes
    a case where it dropped too much). `draw` is read only by text in a string, so a tree-shaking build may not see the
    use. *Inference*; not run.
11. Strictness. Module code is always strict, but a classic script is strict only with a `"use strict"` directive, so
    the same text runs sloppy without one. *Established consensus*: [ECMA-262, strict mode code][strict].
12. HTML inside the text. `</script` ends the element, and `<!--` with `<script` changes how its end is found, also
    from a comment or a string. The standard's advice is to write `\x3C` for the `<` in literals.
    *Established consensus*: [HTML, restrictions for script contents][htmlscript] (living standard, 2026-12).
13. HTML-like comments. In a classic script `<!--` begins a comment (`1 <!-- 2` gave `1`); in module code it does not.
    *Established consensus*: [ECMA-262, Annex B][htmlcomments].

### Classic script or module script from `file:`

14. A module script that is fetched does not load from `file:`, because module requests use CORS. *Established
    consensus*: [MDN, modules on the web][mdnmod]. An inline module has nothing to fetch for itself.
15. An inline classic script and an inline module script both ran from a `file:` page in headless Edge 159; an external
    `<script type="module" src>` did not. *One browser, run here*; Firefox and Safari were not tried.
16. A classic inline script runs as soon as the parser reaches it. A module script is deferred until parsing ends, and
    `defer` has no effect on it. *Established consensus*: [HTML, the script element][htmlexec].
17. Node runs classic text with `vm.Script`, which rejects `export` with a `SyntaxError`. Module text needs
    `vm.SourceTextModule`, which is experimental and behind `--experimental-vm-modules`. *Established consensus*:
    [Node `vm.Module`][vmmodule] (22.12.0 and 24.19.0 docs).

So the script is classic: nothing in it needs module semantics, `"use strict"` gives strictness, the end of the body
gives the timing, and it is the only form the tests can run with a stable API.

### `node:vm`

18. Stability 2, Stable. It is not a security mechanism. *Established consensus*: [Node vm][vm] (22.12.0, 24.19.0).
19. A new context has the language's globals, `Intl` and `Date` among them. Run on Node 24.19.0: it has **no**
    `setTimeout`, `setInterval`, `queueMicrotask`, `structuredClone`, `URL`, `TextEncoder`, `performance`, `process`,
    `require`, `window`, `document`, `requestAnimationFrame` or `ResizeObserver`. It has a `console` object whose `log`
    printed nothing, so a stand-in passes its own `console` if the script writes to it.
20. Objects cross realms with their own prototypes. Run on Node 24.19.0:
    - an array or a `Date` made inside fails `instanceof` outside, and the other way round; `Array.isArray` works;
    - `Intl.DateTimeFormat` inside formats a `Date` passed from outside;
    - `assert.deepStrictEqual` fails between an object or an array made inside and an equal literal outside; a
      `structuredClone` taken outside passes;
    - a property of the context object shadows a built-in global of the same name, so a test can replace `Intl`;
    - `process.env.TZ` set at run time changes the zone a context's `Intl` uses, Windows included
      ([Node `TZ`][tz], since 16.2.0).
21. Errors. The `filename` option names the script in the stack, with line, column and the source line. The error is the
    context's `ReferenceError`, so `assert.throws(fn, ReferenceError)` fails; match `{ name: "ReferenceError" }`
    instead (run, Node 24.19.0). An error thrown by a frame or observer callback that the test calls is an ordinary
    exception in the test.
22. `timeout` bounds the synchronous run only; promise jobs escape it unless `microtaskMode` is `afterEvaluate`
    ([Node vm, timeouts][vmtimeout]). *Established consensus*. A loop between placing and drawing is caught better by
    the test running a capped number of frames and asserting that no more are asked for.

### Typing the page without the DOM library

23. `/// <reference lib="dom" />` in any one file applies to the whole compilation, as `--lib` would.
    *Established consensus*: [TypeScript handbook][triple]. Run with 7.1.2 and the package's options: a second file
    using `document` and `window` failed with TS2584 and TS2304 alone, and passed once the first file held the
    reference.
24. A JSDoc `@typedef` naming only the members used type-checks under the current settings, and `@satisfies` holds the
    stand-in to it: removing a member from the stand-in is error TS2741 (run, 7.1.2).
25. The typedef can be held against the real DOM by hand: a scratch program outside the package with `lib: ["dom"]` and
    `/** @type {PageWindow} */ const real = window;`. It passed for the typedef below and failed for a misspelt
    member. Two limits: a callback or observed target must be typed loosely (`observe(element: object)`; `PageElement`
    there fails against `Element`), and TypeScript compares the generic `querySelectorAll` loosely (run, 7.1.2).

### The same text on every machine

26. `eol=lf` makes a checkout use the line ends of the index ([git attributes][gitattr]). The repository's
    `.gitattributes` already sets `* text=auto eol=lf`. It governs checkout only: a file an editor saves with CRLF keeps
    them until it is checked out again, and `toString` returns them.
27. The HTML parser normalizes newlines before tokenizing ([HTML, input stream][htmlnl]), so the script the browser
    hashes holds LF. Run in Edge 159: a CRLF page whose `script-src` hash was taken over the LF text ran; with the hash
    over the CRLF text the script was blocked. *Established consensus* plus a run.
28. CSP hashes the UTF-8 encoding of the inline script's contents ([CSP Level 3][csp]). *Established consensus*.
29. Therefore normalize in the assembler, `.replace(/\r\n?/g, "\n")`. It cannot change the script's meaning here: a
    line terminator outside a template literal means the same either way, and a template literal already reads CRLF as
    LF. A hash in the page is computed from the final text at draw time, never written down as a constant.

## How comparable projects do it

- **next-themes 0.4.6** puts one function, with its helpers nested in it, into the page as
  `` `(${script.toString()})(${scriptArgs})` `` ([`index.tsx`][ntsrc]). This is the recommended shape, and
  [#370][nt370] is its failure when a consumer's build keeps names.
- **React Router 8.5.5**, `ScrollRestoration`: an arrow function's `.toString()` in
  `` `(${restoreScroll})(…)` `` ([`lib.tsx`][rrsrc]).
- **Puppeteer 26.3.0** (`puppeteer-core`) `stringifyFunction` repairs method shorthand by prefixing `function `
  ([`Function.ts`][ppsrc]). **Playwright 1.66.1** sends `String(pageFunction)` ([`jsHandle.ts`][pwsrc]).
- **Playwright's own injected script** is not sent by `toString`: a build step bundles it with esbuild into
  `export const source = …` in a generated folder that git ignores ([`generate_injected.js`][pwgen]). That is what
  esbuild recommends, and it needs a build step.

The other options, against the requirements:

| Option | Why not here |
|---|---|
| Read the module's file when a page is drawn | The built file has no file beside it; a file with `export` can only be a module script, which `vm.Script` cannot run; `import … with { type: "text" }` arrives in Node 24.19.0 and 26.5.0, not 22.12 ([Node text modules][textmod]) |
| Hold the script as a string | The type check reads nothing inside a string, and a pure function can be called only by evaluating it |
| Generate and commit it | A build step and two copies to hold equal |

## Pitfalls and regrets

| Hazard | Rule or test that keeps the package safe |
|---|---|
| A module-level name or an import in the function | Test: the module, comments aside, is `export ` plus `String(pageScript)` and nothing else |
| A Node global (`process`, `Buffer`, `require`), which the type check allows because of `@types/node` | The script runs in a bare context; every branch is run by a case |
| A browser global reached bare (`document`, `ResizeObserver`) | The type check refuses it, with no DOM library; go through the parameter. It lets `navigator`, `setTimeout` and `console`, which Node's types declare, pass (run, 7.1.2) |
| Helpers from `keepNames`, lowering or instrumentation | The run of the text; the equality test above also fails under any rewriting loader |
| A method or a bound function assembled into the text | One function declaration, so neither arises |
| A missing `"use strict"` | Test: the text begins with it |
| `<!--`, `<script`, `</script` in code, a string or a comment | Test: `doesNotMatch(text, /<!--\|<\/?script/i)` |
| CRLF in a working copy | The assembler normalizes; test: no `\r` |
| Text of a document spliced into the script | The script takes no arguments from the document: values are read from the page |
| Cross-realm assertions | Compare strings and fields; `structuredClone` before `deepStrictEqual` |

`src/preview/` cannot join the pure folders of `test/gating/src.test.js` as that test stands: it forbids `Date`, which
the script needs to write a stamp.

**For the built file.** A concatenation that only removes `import` and `export` leaves the function's text untouched. A
bundler reprints: esbuild's output is not the source's text, `keepNames` must stay off, and Rollup's `iife` and `umd`
formats indent by default ([`output.indent`][rollupindent]). Two tests on the built file cover it, both possible with
`node:child_process`, `node:vm` and `node:assert`:

1. Draw a page with the built file, take the text between `<script>` and `</script>`, and run it against the stand-in.
   This catches injected helpers, a removed `draw` and renamed names on every path the stand-in drives.
2. Assert that this text equals the package's `scriptText()`. This holds "one document gives one page" across the two
   forms of the package, and fails on any reprint.

## Recommendation for this repo

One function, one module, its source text as a classic script. It is the only option that needs no build step, survives
a single built file, and lets the type check, the pure-function tests and the run of the page's text all read the same
code. Its known weakness, that tools rewrite function text, is testable.

- `src/preview/page-script.js`: the typedefs and `pageScript`, nothing else.
- `src/preview/script.js`: `scriptText()`. The drawing code wraps it as `<script>` + text + `</script>` and, if it sets
  a Content Security Policy, hashes that same string.
- Tests, placed as `CONTRIBUTING.md` has it: the pure functions and the run of the script in `test/component/preview/`,
  the module's shape and the text rules in `test/gating/preview/`. The real run takes the script out of a drawn page.

If the script grows too large for one function, split it into several modules of the same shape and pass one's result
into another in the assembled text. Do not go back to a list of top-level helpers: one forgotten name fails only on the
branch that calls it.

### Worked example

Run on Node 24.19.0 (4 tests pass) and type-checked with TypeScript 7.1.2 under the package's compiler options (no
errors). The same script, put into a page with a hash-only `script-src` and opened from `file:` in Edge 159, wrote the
time, placed the item and set the path. The geometry is a placeholder. The one test file holds all the cases for
brevity.

`src/preview/page-script.js`:

```js
// The script of the preview page. The module holds pageScript and its types, and nothing else: the page runs the
// function's own source text, so the function may name its own parts, the language's globals and what it is handed.

/** @typedef {{ x: number, y: number, width: number, height: number }} Box */

/**
 * The members of a page's element that the script uses.
 * @typedef {{
 *   getAttribute(name: string): string | null,
 *   setAttribute(name: string, value: string): void,
 *   getBoundingClientRect(): Box,
 *   textContent: string | null,
 *   style: { left: string, top: string },
 * }} PageElement
 */

/**
 * The members of the page's window that the script uses.
 * @typedef {{
 *   document: {
 *     body: PageElement,
 *     getElementById(id: string): PageElement | null,
 *     querySelectorAll(selector: string): Iterable<PageElement>,
 *   },
 *   ResizeObserver: new (changed: () => void) => { observe(element: object): void },
 *   requestAnimationFrame(frame: () => void): number,
 * }} PageWindow
 */

/**
 * The whole of the page's script. It takes nothing from its module, so its source text is the script.
 * @returns  the two pure functions, for a test, and draw, which the script calls with the window
 */
export function pageScript() {
  /**
   * A straight path between the facing sides of two boxes. Pure.
   * @param {Box} from
   * @param {Box} to
   * @returns {string}
   */
  function pathBetween(from, to) {
    const ahead = from.x + from.width / 2 <= to.x + to.width / 2;
    const start = ahead ? from.x + from.width : from.x;
    const end = ahead ? to.x : to.x + to.width;
    return `M ${start} ${from.y + from.height / 2} L ${end} ${to.y + to.height / 2}`;
  }

  /**
   * The places of a count of points on a circle round 0, 0, the first at the top. Pure.
   * @param {number} count
   * @param {number} radius
   * @returns {{ x: number, y: number }[]}
   */
  function pointsRound(count, radius) {
    return Array.from({ length: count }, (_, index) => {
      const angle = (2 * Math.PI * index) / count - Math.PI / 2;
      return { x: Math.round(radius * Math.cos(angle)), y: Math.round(radius * Math.sin(angle)) };
    });
  }

  /**
   * Writes the times, places the items of each circle and draws the connectors, and draws again on a change of size.
   * @param {PageWindow} page
   */
  function draw(page) {
    const { document } = page;
    const local = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });
    for (const time of document.querySelectorAll("time[datetime]")) {
      time.textContent = local.format(new Date(time.getAttribute("datetime") ?? ""));
    }

    let waiting = false;
    const redraw = () => {
      waiting = false;
      const items = [...document.querySelectorAll("[data-orbit-item]")];
      pointsRound(items.length, 100).forEach((point, index) => {
        const item = /** @type {PageElement} */ (items[index]);
        item.style.left = `${point.x}px`;
        item.style.top = `${point.y}px`;
      });
      for (const path of document.querySelectorAll("path[data-to]")) {
        const layer = document.getElementById("connectors");
        const from = document.getElementById(path.getAttribute("data-from") ?? "");
        const to = document.getElementById(path.getAttribute("data-to") ?? "");
        if (layer !== null && from !== null && to !== null) {
          const origin = layer.getBoundingClientRect();
          /** @param {PageElement} element */
          const boxOf = (element) => {
            const { x, y, width, height } = element.getBoundingClientRect();
            return { x: x - origin.x, y: y - origin.y, width, height };
          };
          path.setAttribute("d", pathBetween(boxOf(from), boxOf(to)));
        }
      }
    };
    const soon = () => {
      if (!waiting) {
        waiting = true;
        page.requestAnimationFrame(redraw);
      }
    };
    new page.ResizeObserver(soon).observe(document.body);
    soon();
  }

  return { pathBetween, pointsRound, draw };
}
```

`src/preview/script.js`:

```js
// The text of the page's one script, as it stands in the page. Pure.
import { pageScript } from "./page-script.js";

/**
 * A classic script, strict, that runs pageScript against the window. Its line ends are LF on every checkout.
 * @returns {string}
 */
export function scriptText() {
  return `"use strict";\n(${pageScript})().draw(globalThis);\n`.replace(/\r\n?/g, "\n");
}
```

`test/component/preview/script.test.js`, the smallest stand-in included:

```js
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import vm from "node:vm";
import { pageScript } from "../../../src/preview/page-script.js";
import { scriptText } from "../../../src/preview/script.js";

/** @typedef {import("../../../src/preview/page-script.js").Box} Box */
/** @typedef {import("../../../src/preview/page-script.js").PageElement} PageElement */
/** @typedef {import("../../../src/preview/page-script.js").PageWindow} PageWindow */

const { pathBetween, pointsRound } = pageScript();

/**
 * A stand-in for one element: a fixed box, attributes in a map.
 * @param {Box} box
 * @param {Readonly<Record<string, string>>} [attributes]
 */
function element(box, attributes = {}) {
  const held = new Map(Object.entries(attributes));
  /** @satisfies {PageElement} */
  const made = {
    textContent: "",
    style: { left: "", top: "" },
    getAttribute: (/** @type {string} */ name) => held.get(name) ?? null,
    setAttribute: (/** @type {string} */ name, /** @type {string} */ value) => void held.set(name, value),
    getBoundingClientRect: () => box,
  };
  return made;
}

/**
 * A stand-in for the page, with the frames and the reports of size held until a case asks for them.
 * @param {ReadonlyMap<string, PageElement>} byId
 * @param {ReadonlyMap<string, readonly PageElement[]>} bySelector
 */
function standIn(byId, bySelector) {
  /** @type {(() => void)[]} */
  const frames = [];
  /** @type {(() => void)[]} */
  const observers = [];
  /** @satisfies {PageWindow} */
  const page = {
    document: {
      body: element({ x: 0, y: 0, width: 800, height: 600 }),
      getElementById: (/** @type {string} */ id) => byId.get(id) ?? null,
      querySelectorAll: (/** @type {string} */ selector) => {
        const found = bySelector.get(selector);
        assert.ok(found, `the stand-in has no answer for ${selector}`);
        return found;
      },
    },
    ResizeObserver: class {
      /** @param {() => void} changed */
      constructor(changed) {
        observers.push(changed);
      }
      observe() {}
    },
    requestAnimationFrame: (/** @type {() => void} */ frame) => frames.push(frame),
  };
  return {
    page,
    frames,
    resize: () => observers.forEach((changed) => changed()),
    frame: () => frames.splice(0).forEach((frame) => frame()),
  };
}

/**
 * Runs a classic script in a context that holds the language's own globals and what it is given, and no more.
 * @param {string} text
 * @param {object} globals
 */
function run(text, globals) {
  new vm.Script(text, { filename: "preview-script.js" }).runInContext(vm.createContext({ ...globals }), {
    timeout: 1000,
  });
}

describe("the page's script", () => {
  it("computes a path and points round a centre", () => {
    const left = { x: 0, y: 0, width: 10, height: 10 };
    const right = { x: 30, y: 0, width: 10, height: 10 };
    assert.equal(pathBetween(left, right), "M 10 5 L 30 5");
    assert.deepEqual(pointsRound(2, 100), [{ x: 0, y: -100 }, { x: 0, y: 100 }]);
  });

  it("writes times in the reader's zone, places items and draws connectors", () => {
    process.env["TZ"] = "Asia/Kolkata";
    const layer = element({ x: 8, y: 8, width: 800, height: 600 });
    const from = element({ x: 8, y: 8, width: 10, height: 10 });
    const to = element({ x: 38, y: 8, width: 10, height: 10 });
    const path = element({ x: 0, y: 0, width: 0, height: 0 }, { "data-from": "a", "data-to": "b" });
    const time = element({ x: 0, y: 0, width: 0, height: 0 }, { datetime: "2026-01-02T03:04:00Z" });
    const item = element({ x: 0, y: 0, width: 4, height: 4 });
    const stand = standIn(
      new Map([["connectors", layer], ["a", from], ["b", to]]),
      new Map([["time[datetime]", [time]], ["[data-orbit-item]", [item]], ["path[data-to]", [path]]]),
    );
    run(scriptText(), stand.page);
    const options = /** @type {const} */ ({ dateStyle: "medium", timeStyle: "short" });
    assert.equal(time.textContent, new Intl.DateTimeFormat(undefined, options).format(Date.UTC(2026, 0, 2, 3, 4)));
    stand.resize();
    assert.equal(stand.frames.length, 1, "one frame is waiting however many reports come");
    stand.frame();
    assert.equal(path.getAttribute("d"), "M 10 5 L 30 5");
    assert.equal(item.style.top, "-100px");
  });

  it("is strict, holds nothing that ends or hides a script element, and has LF line ends", () => {
    const text = scriptText();
    assert.ok(text.startsWith('"use strict";\n'));
    assert.doesNotMatch(text, /<!--|<\/?script/i);
    assert.doesNotMatch(text, /\r|\0/);
  });

  it("has a module that holds the function and nothing else the function could take a name from", () => {
    const source = readFileSync(new URL("../../../src/preview/page-script.js", import.meta.url), "utf8")
      .replace(/\r\n?/g, "\n");
    const start = source.indexOf("\nexport function pageScript()");
    assert.equal(source.slice(start), `\nexport ${String(pageScript).replace(/\r\n?/g, "\n")}\n`);
    assert.doesNotMatch(source.slice(0, start).replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ""), /\S/);
  });
});
```

Further runs on the same example:

- with every source line ending in CRLF, the 4 tests still passed, `String(pageScript)` held `\r` and `scriptText()`
  did not;
- a constant moved to module level: `tsc` passed; the run failed (`ReferenceError: RADIUS is not defined`) and so did
  the module-shape case;
- a hand-added `__name(draw, "draw")` as `keepNames` writes it: the run failed (`__name is not defined`) and so did the
  module-shape case;
- running the script added no global to the context; its text is 2830 characters, comments included.

## Load-bearing claims

1. "If func is an Object, func has a [[SourceText]] internal slot, func.[[SourceText]] is a sequence of Unicode code
   points, and HostHasSourceTextAvailable(func) is true, then Return CodePointsToString(func.[[SourceText]])."
   [ECMA-262][tostring], es2026.
2. "Module code is always strict mode code." [ECMA-262][strict], es2026.
3. "Doing this with esbuild is not supported and may not work. In particular, esbuild often uses helper methods to
   implement certain features and it assumes that JavaScript scope rules have not been tampered with."
   [esbuild][es-tostring], current documentation, 0.28.2.
4. "With the istanbul coverage provider, source files are instrumented by injecting a module-scoped counter
   (cov_&lt;hash&gt;) into every function." [rstest#1543][rstest1543], 2026-07.
5. "The reason for this is that module requests use CORS, and `file://` URLs are never same-origin."
   [MDN][mdnmod], current.
6. "The `defer` attribute has no effect on module scripts." [HTML][htmlexec], living standard, 2026-12.
7. "This feature is only available with the `--experimental-vm-modules` command flag enabled."
   [Node `vm.Module`][vmmodule], 24.19.0.
8. "The `node:vm` module is not a security mechanism. Do not use it to run untrusted code." [Node vm][vm], 22.12.0.
9. "For example, adding `/// <reference lib="es2017.string" />` to one of the files in a compilation is equivalent to
   compiling with `--lib es2017.string`." [TypeScript handbook][triple], current.
10. "Before the tokenization stage, the input stream must be preprocessed by normalizing newlines."
    [HTML][htmlnl], living standard, 2026-12.
11. "The CSP spec specifies that the contents of an inline `<script>` element or event handler needs to be encoded using
    UTF-8 encode before computing its hash." [CSP Level 3][csp], editor's draft, 2026-12.
12. "This setting uses the same line endings in the working directory as in the index when the file is checked out."
    [git attributes, `eol=lf`][gitattr], git 2.52.0.

## Gaps

- Nothing was run on Node 22.12.0, only 24.19.0. The APIs used are long-standing; the two continuous integration runs
  would show a difference.
- No bundler, transpiler or coverage instrumenter was run. Their effects come from documentation and issue reports; the
  injected helper was simulated by hand.
- Whether Rollup treats a function interpolated into a template literal as used in every way, and so keeps `draw` and
  its branches, is not established. Test 1 on the built file settles it for whatever build is chosen.
- Whether the built file keeps the function's text depends on how it is built. If it reprints, the package and the built
  file give pages that differ, unless "the same page" is promised per form of the package only.
- Only Edge (Chromium) was tried from `file:`. A classic inline script does not rest on that result.
- The typedef's fit to the real DOM has no automatic test: the check of finding 25 is by hand and partial.

[tostring]: https://tc39.es/ecma262/multipage/fundamental-objects.html#sec-function.prototype.tostring
[strict]: https://tc39.es/ecma262/multipage/ecmascript-language-source-code.html#sec-strict-mode-code
[htmlcomments]: https://tc39.es/ecma262/multipage/additional-ecmascript-features-for-web-browsers.html#sec-html-like-comments
[es-tostring]: https://esbuild.github.io/content-types/#function-tostring
[es-keep]: https://esbuild.github.io/api/#keep-names
[es1438]: https://github.com/evanw/esbuild/issues/1438
[tsx113]: https://github.com/privatenumber/tsx/issues/113
[nt370]: https://github.com/pacocoursey/next-themes/issues/370
[rstest1543]: https://github.com/web-infra-dev/rstest/issues/1543
[tshelpers]: https://www.typescriptlang.org/tsconfig/importHelpers.html
[swc]: https://swc.rs/docs/configuration/compilation
[rollup6809]: https://github.com/rollup/rollup/pull/6809
[rollupindent]: https://rollupjs.org/configuration-options/#output-indent
[htmlscript]: https://html.spec.whatwg.org/multipage/scripting.html#restrictions-for-contents-of-script-elements
[htmlexec]: https://html.spec.whatwg.org/multipage/scripting.html#attr-script-defer
[htmlnl]: https://html.spec.whatwg.org/multipage/parsing.html#preprocessing-the-input-stream
[mdnmod]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_on_the_web
[vm]: https://nodejs.org/docs/v22.12.0/api/vm.html
[vmmodule]: https://nodejs.org/docs/v24.19.0/api/vm.html#class-vmmodule
[vmtimeout]: https://nodejs.org/docs/v24.19.0/api/vm.html#timeout-interactions-with-asynchronous-tasks-and-promises
[tz]: https://nodejs.org/docs/v22.12.0/api/cli.html#tz
[textmod]: https://nodejs.org/api/esm.html#text-modules
[triple]: https://www.typescriptlang.org/docs/handbook/triple-slash-directives.html
[gitattr]: https://git-scm.com/docs/gitattributes
[csp]: https://w3c.github.io/webappsec-csp/
[ntsrc]: https://github.com/pacocoursey/next-themes/blob/v0.4.6/next-themes/src/index.tsx
[rrsrc]: https://github.com/remix-run/react-router/blob/react-router@8.5.5/packages/react-router/lib/dom/lib.tsx
[ppsrc]: https://github.com/puppeteer/puppeteer/blob/puppeteer-core-v26.3.0/packages/puppeteer-core/src/util/Function.ts
[pwsrc]: https://github.com/microsoft/playwright/blob/v1.66.1/packages/playwright-core/src/client/jsHandle.ts
[pwgen]: https://github.com/microsoft/playwright/blob/v1.66.1/utils/generate_injected.js
