// Writes the expected board-elements/1 document of every fixture board, as its kind's code makes it, and prints each
// one's path, its size and whether its bytes changed. Run it from dashboards-js/ with
//
//   node test/gating/boards/write-expected.js
//
// after a change of a kind's code or of a fixture board's data that means to change them, then run it again: the
// second run changes none. Read what changed in the preview before it is committed. Its name does not end in .test.js,
// so no test set runs it.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { boardKinds } from "../../../src/kinds/shipped.js";
import { contractUrl } from "../contract/support.js";
import { expectedForm, fixtureBoards } from "./support.js";

for (const kind of boardKinds.kinds) {
  for (const board of fixtureBoards(kind.id)) {
    const made = kind.makeTree(board.documents());
    if (!made.success) {
      throw new Error(`${board.key}: ${JSON.stringify(made.problems)}`);
    }
    const text = expectedForm(made.value);
    const url = contractUrl(board.expected);
    const same = existsSync(url) && board.expectedText() === text;
    if (!same) {
      mkdirSync(fileURLToPath(new URL(".", url)), { recursive: true });
      writeFileSync(url, text);
    }
    console.log(`contract/${board.expected}: ${Buffer.byteLength(text)} bytes, ${same ? "unchanged" : "changed"}`);
  }
}
