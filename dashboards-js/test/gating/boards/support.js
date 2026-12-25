// What the tests of the kinds of board share: the fixture boards the contract's index names, each with its data and
// the place of its expected board-elements/1 document, and the form that document is written in. It reads files only.
// Its name does not end in .test.js, so no test set runs it as a test.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { contractUrl, readContractJson } from "../contract/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */

/**
 * A fixture board: key, the key of its first data document, which names it and is its path below the boards' folder;
 * documents, its data documents, parsed anew; expected, the path of its expected document below contract/; and
 * expectedText, that document as it stands.
 * @typedef {{
 *   readonly key: string;
 *   readonly documents: () => readonly unknown[];
 *   readonly expected: string;
 *   readonly expectedText: () => string;
 * }} FixtureBoard
 */

/**
 * What is read of the fixture boards' index.
 * @typedef {{ readonly kind: string; readonly documents: readonly { readonly key: string }[] }} IndexedBoard
 */
/** @typedef {{ readonly repositories: readonly { readonly boards: readonly IndexedBoard[] }[] }} FixtureIndex */

/**
 * The fixture boards of a kind of board, in the index's order.
 * @param {string} kind
 * @returns {readonly FixtureBoard[]}
 */
export function fixtureBoards(kind) {
  const index = /** @type {FixtureIndex} */ (/** @type {unknown} */ (readContractJson("fixtures/boards/index.json")));
  return index.repositories
    .flatMap(({ boards }) => boards)
    .filter((board) => board.kind === kind)
    .map(({ documents }) => {
      const key = documents[0]?.key ?? "";
      const expected = `fixtures/expected/${key}`;
      return {
        key,
        documents: () => documents.map((document) => readContractJson(`fixtures/boards/${document.key}`)),
        expected,
        expectedText: () => readFileSync(fileURLToPath(contractUrl(expected)), "utf8"),
      };
    });
}

/**
 * A tree as an expected document is written: JSON of two-space indent with a final line feed.
 * @param {Tree} tree
 * @returns {string}
 */
export function expectedForm(tree) {
  return `${JSON.stringify(tree, null, 2)}\n`;
}
