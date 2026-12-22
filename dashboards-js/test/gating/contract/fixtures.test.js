// Holds the documents of contract/fixtures/ to their schemas, to the rules beyond the schemas, to their records and to
// the list of their files, and the fixture boards to their index. Each folder of documents has a record beside it, a
// JSON array with one entry per document: what a valid one holds, the keyword or the rule an invalid one breaks and
// where, and the places at which a newer one is newer.
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { before, describe, it } from "node:test";
import {
  contractUrl,
  createAjv,
  elementProblems,
  elementsOf,
  enumOf,
  indexProblems,
  kindsOf,
  listJson,
  majorOf,
  newerFaults,
  readContractBytes,
  readContractJson,
  readRecord,
  readSchema,
  refusalFaults,
  REFUSING_KEYWORDS,
  sha256,
  tokenProblems,
  writerFaults,
} from "./support.js";

/** @typedef {import("./support.js").SchemaObject} SchemaObject */
/** @typedef {import("./support.js").ErrorObject} ErrorObject */
/** @typedef {import("./support.js").ValidateFunction} ValidateFunction */
/** @typedef {import("./support.js").SchemaName} SchemaName */
/** @typedef {import("./support.js").Group} Group */
/** @typedef {import("./support.js").Json} Json */
/** @typedef {import("./support.js").Problem} Problem */

//region What the cases share
/** @type {readonly SchemaName[]} */
const NAMES = ["board-elements", "board-index", "board-tokens"];
/** @type {readonly Group[]} */
const GROUPS = ["valid", "invalid", "newer"];

// The rules beyond each schema, by their ids, as contract/README.md states them.
/** @type {Readonly<Record<SchemaName, readonly string[]>>} */
const RULES = {
  "board-elements": [
    "key-once",
    "key-target",
    "target-kind",
    "tabs-together",
    "canvas-place",
    "text-or-time",
    "bar-bounds",
    "subject-once",
  ],
  "board-index": ["document-key-once", "repository-once"],
  "board-tokens": ["names-once"],
};

// The fields every kind of element takes, and those that mean the same wherever they stand.
const SHARED_FIELDS = [
  "key",
  "tone",
  "state",
  "subject",
  "at",
  "size",
  "marks",
  "action",
  "text",
  "time",
  "place",
  "children",
];

/** @type {Readonly<Record<SchemaName, SchemaObject>>} */
const schemas = {
  "board-elements": readSchema("board-elements"),
  "board-index": readSchema("board-index"),
  "board-tokens": readSchema("board-tokens"),
};
const tokenNames = {
  tones: enumOf(schemas["board-tokens"], "toneName"),
  textRoles: enumOf(schemas["board-tokens"], "textRoleName"),
  states: enumOf(schemas["board-tokens"], "stateName"),
};
// What a reader of board-elements/1 reads: the lists and keyed parts each kind takes, and the placements of the major.
const major = majorOf(schemas["board-elements"]);

/**
 * The breaks of the rules beyond a schema in a document.
 * @param {SchemaName} name
 * @param {Json} document
 * @returns {readonly Problem[]}
 */
function problemsOf(name, document) {
  if (name === "board-elements") {
    return elementProblems(document, major);
  }
  return name === "board-index" ? indexProblems(document) : tokenProblems(document, tokenNames);
}

/**
 * @param {Json | undefined} value
 * @returns {value is { readonly [key: string]: Json }}
 */
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * The value as a list: an empty one for anything that is no array.
 * @param {Json | undefined} value
 * @returns {readonly Json[]}
 */
function listOf(value) {
  return Array.isArray(value) ? value : [];
}

/**
 * Problems, as an assertion's words.
 * @param {readonly Problem[]} problems
 * @returns {string}
 */
function problemWords(problems) {
  return problems.map((problem) => `${problem.rule} at "${problem.at}" (${problem.message})`).join(", ");
}

/**
 * Every file and every folder under a folder of the contract, by their paths below it, with / between the segments:
 * the files alone, and, as names, the files and the folders together. Each folder is read in the order of its entries'
 * names, a folder before what it holds.
 * @param {string} folder  the folder's path below contract/
 * @returns {{ readonly files: readonly string[]; readonly names: readonly string[] }}
 */
function walk(folder) {
  /** @type {string[]} */
  const files = [];
  /** @type {string[]} */
  const names = [];
  /** @param {string} below */
  const read = (below) => {
    const entries = readdirSync(contractUrl(`${folder}/${below}`), { withFileTypes: true });
    for (const entry of entries.toSorted((first, second) => (first.name < second.name ? -1 : 1))) {
      names.push(`${below}${entry.name}`);
      if (entry.isDirectory()) {
        read(`${below}${entry.name}/`);
      } else {
        files.push(`${below}${entry.name}`);
      }
    }
  };
  read("");
  return { files, names };
}

/**
 * The fixture boards' expected board-elements/1 documents, by their paths below contract/. The folder that holds
 * them arrives with the first fixture board, so there are none until it exists.
 * @returns {readonly string[]}
 */
function expectedDocuments() {
  if (!existsSync(contractUrl("fixtures/expected/"))) {
    return [];
  }
  return walk("fixtures/expected")
    .files.filter((file) => file.endsWith(".json"))
    .map((file) => `fixtures/expected/${file}`);
}

/**
 * The data documents an index names, each with its key and its revision, in order.
 * @param {Json} index
 * @returns {readonly { readonly key: string; readonly revision: Json | undefined }[]}
 */
function documentsOf(index) {
  /** @type {{ readonly key: string; readonly revision: Json | undefined }[]} */
  const found = [];
  for (const repository of listOf(isObject(index) ? index.repositories : undefined)) {
    for (const board of listOf(isObject(repository) ? repository.boards : undefined)) {
      for (const entry of listOf(isObject(board) ? board.documents : undefined)) {
        if (isObject(entry) && typeof entry.key === "string") {
          found.push({ key: entry.key, revision: entry.revision });
        }
      }
    }
  }
  return found;
}

/**
 * The key of each board's first data document, the one that names the board, in the order an index holds the boards.
 * @param {Json} index
 * @returns {readonly string[]}
 */
function firstKeysOf(index) {
  /** @type {string[]} */
  const found = [];
  for (const repository of listOf(isObject(index) ? index.repositories : undefined)) {
    for (const board of listOf(isObject(repository) ? repository.boards : undefined)) {
      const first = listOf(isObject(board) ? board.documents : undefined)[0];
      if (isObject(first) && typeof first.key === "string") {
        found.push(first.key);
      }
    }
  }
  return found;
}

/**
 * The refusal keywords a schema uses. The names under properties and $defs are no keywords, and a default, an enum
 * and a const hold values and no schema.
 * @param {SchemaObject} schema
 * @returns {readonly string[]}
 */
function refusalsIn(schema) {
  /** @type {Set<string>} */
  const found = new Set();
  /** @param {unknown} node */
  const read = (node) => {
    if (Array.isArray(node)) {
      node.forEach(read);
      return;
    }
    if (typeof node !== "object" || node === null) {
      return;
    }
    for (const [keyword, value] of Object.entries(node)) {
      if (REFUSING_KEYWORDS.includes(keyword)) {
        found.add(keyword);
      }
      if (keyword === "properties" || keyword === "$defs") {
        Object.values(value ?? {}).forEach(read);
      } else if (keyword !== "default" && keyword !== "enum" && keyword !== "const") {
        read(value);
      }
    }
  };
  read(schema);
  return REFUSING_KEYWORDS.filter((keyword) => found.has(keyword));
}

/**
 * Notes the fields an object of a form writes.
 * @param {Map<string, Set<string>>} written  the fields written, by the name of the form's definition
 * @param {string} form
 * @param {Json | undefined} object
 */
function noteIn(written, form, object) {
  if (!isObject(object)) {
    return;
  }
  const names = written.get(form) ?? new Set();
  written.set(form, names);
  for (const name of Object.keys(object)) {
    names.add(name);
  }
}

/**
 * The fields that no valid document writes: for the top level, "", and for each definition of a schema that names
 * properties, each property no object of that form writes. The column placement is the default, which a writer never
 * writes, so its kind alone is asked of no document.
 * @param {SchemaObject} schema
 * @param {ReadonlyMap<string, ReadonlySet<string>>} written  the fields written, by the name of the form's definition
 * @param {string} name  the schema's name, for the words
 * @returns {readonly string[]}
 */
function unwritten(schema, written, name) {
  /** @type {string[]} */
  const missing = [];
  /** @type {readonly (readonly [string, unknown])[]} */
  const forms = [["", schema], ...Object.entries(schema.$defs ?? {})];
  for (const [form, def] of forms) {
    if (typeof def !== "object" || def === null || !("properties" in def)) {
      continue;
    }
    const properties = def.properties;
    for (const field of Object.keys(typeof properties === "object" && properties !== null ? properties : {})) {
      if (form === "placement-column" && field === "kind") {
        continue;
      }
      if (written.get(form)?.has(field) !== true) {
        missing.push(`${name}/1's field ${field} of ${form === "" ? "the top level" : form}`);
      }
    }
  }
  return missing;
}
//endregion

//region The list of the folders' files
/**
 * Every file of each schema's folder of documents, by its path below contract/fixtures/<schema name>/, with the SHA-256
 * of its bytes: the documents every module is tested against and their records. A document or a record changes, comes
 * or goes only with its line here, in the same change.
 * @type {ReadonlyMap<SchemaName, readonly (readonly [string, string])[]>}
 */
const MANIFEST = new Map([
  [
    "board-elements",
    [
      ["invalid/arrow-to-part.json", "62f0fc2656d734aa9cb39777234b2dce2e36c54ed42516a9d8445f68e423a05e"],
      ["invalid/at-off-canvas.json", "ade160807b30c7df2565a68055fdd13a02db7de12cf7af27cdc2393c12a05fb5"],
      ["invalid/blank-key.json", "1b00c6df1a05e3afe29463ec88053d853d716814bcebbdc413d02a77b7a8ff27"],
      ["invalid/board-key-too-long.json", "0c3cef9c62d7e0fc46f1105d1613ea40211d1fc3237bdc873fdbdc85bdcd9eea"],
      ["invalid/canvas-child-unplaced.json", "fe356a070e6e36724947af2dbe41780ab32c75c3bd7f8ff1fcf481fcccbe59e7"],
      ["invalid/card-without-title.json", "b254921cd769e2564dab375399a1b71472202a0e6cc0bd15df18e65a8fe9f094"],
      ["invalid/key-not-string.json", "2f93d9b8e5ac4f3e1b71c6d86a1a635e0c8f3d65043d9cbaa21efd8eefc6ff41"],
      ["invalid/key-twice-across-lists.json", "dd8673ffe6231b7944646a0f09c828429b87ea02a707d06285f4651796261649"],
      [
        "invalid/key-twice-inspector-and-legends.json",
        "8f73d8e32e57e842bc3de22ae2d00d721136409c3df1c2731a656869329d2105",
      ],
      ["invalid/key-twice-legends-and-footer.json", "b0fde1fb286d62386e065acb31afd88cebcb4ac0ecac6d4549962dffd40121c5"],
      ["invalid/key-twice-on-and-off.json", "73df770512d3508f40941ce5115aac73d9ebb891f0f5dced6e94064ce36bebac"],
      ["invalid/key-twice-own-and-child.json", "a57aeca18c25035a29ece8f690364b614dcd4dc90ab2b6eda37b8a68fa725d84"],
      ["invalid/key-twice-own-and-part.json", "d0e2968879fc64e964bf0f19f91aba582a81bd3e6a8b28a5a367d263da48b4d6"],
      ["invalid/key-twice-part.json", "1e5287eae34c5d4a5b25500f68c442d2bc2b39a7715cef32768b57a56a6c0b48"],
      ["invalid/key-twice-slot.json", "3ff4ee959174aed851cc974bfd45dcbdd1b0329a7566f539dfc1fe05d345ac0b"],
      ["invalid/key-twice-step.json", "0cc2d01314b399ef5c2c2d37e8275feac168128dc2d8fe19e84ae3185dd60890"],
      ["invalid/key-twice-tabs-and-inspector.json", "8b6a0b90859fd3059472fcfb28c97af629610f2ff23e430ce671b1fe8b8c0454"],
      ["invalid/key-twice-unknown-kind.json", "b9c099833f96f728d6533275982f1245070b43296e84d93fd97060745fa1948e"],
      ["invalid/key-twice.json", "f938fcf46b5516b0d3ab78986406cdf014bb8272657a81e7b03ff69ae47452f7"],
      ["invalid/key-with-byte-order-mark.json", "f7dfd2ce910f39148609732f9a5938436d4b08f17268b43992dcfdd9ff8cd0dc"],
      ["invalid/key-with-no-break-space.json", "3b4a271bcd4f35f69500ede9e89779d7bbe49576d6b976ae3c4af85dde8a1cbe"],
      ["invalid/legends-hold-a-card.json", "63ffbfc2c04e994c567d95e07b0788a67920d5cf5be8792166402ffb74001390"],
      ["invalid/legends-hold-an-unknown-kind.json", "143279e1dc7f9d21818030c5adef50d3057ff06c727b2b0df7a7b5322eb73a03"],
      ["invalid/link-not-http.json", "5d102dff92ae4607224cb9a3a9096b8256eae588db332cd13456c6ab1a12e609"],
      ["invalid/negative-value.json", "2aaf370a2f16b75cb8114b2208f61d32465a9c248db55bffd58cde954753e02d"],
      ["invalid/no-key.json", "173c2b81f3bc98d9bfa4a22c3d5466d7f207db0ccfc02049c272684a300087d5"],
      ["invalid/no-kind.json", "81c1c7283aaac323cf3b77c0822dc1cc3da08453ebde9e0be6a758af7a588909"],
      ["invalid/no-title.json", "4f3bd76457602ebd6dfa7946a90ebb3cf01c76345e10e19d4b87fd5e8d47b8c1"],
      ["invalid/path-climbs.json", "53eef6ccc4b9a33c64e6797c92582e05a1ba95d5d7b9be594ad7b819d194163f"],
      ["invalid/select-no-keys.json", "778b927627ddc954d7e38f47cf3762bf43a8a90a350e98b713f93cc2694115cd"],
      ["invalid/set-switch-wrong-kind.json", "bc953ea96c64e468d6f174af686ca577c05c06b3f5691e04d7a2b0b096cc6f03"],
      ["invalid/size-off-canvas.json", "c5ba37ecb051858d96196e266fec64c486e210f570d268f28989ba79171323fc"],
      ["invalid/slots-over-max.json", "9c030c5059d7b93af46d1b16d24d3bca4713d783ed06e9f4d77ef6526b92b2a2"],
      ["invalid/stamp-day-not-in-month.json", "29b33f396bdd5d4abba9dbadf2d110110f2855a0bdd9e42065ff478b108d2596"],
      ["invalid/stamp-hour-24.json", "b6b5ea6becc36dc0e48a4136cc182fd4c74af92195d2bc1b660ef697bf92ba23"],
      ["invalid/stamp-leap-day-of-a-century.json", "6bef17601bdae1c9faa82a391ad06419540bed8d6b8e81180767f478d7e5747b"],
      ["invalid/stamp-minute-60.json", "2862509cfaa72fa07dbb40aa9bb940f02600bc031ac7dc7e4f97bbd8e0cb4a4d"],
      ["invalid/stamp-month-13.json", "8bff884ed066c02956307288bbc50956f89e9a3af3d270c4276135d92f5e5fba"],
      ["invalid/stamp-second-60.json", "87269ac3c61370ab99db91f0b51cbdd90757866736c87895fa022b0306297e8b"],
      ["invalid/stamp-with-milliseconds.json", "2d5504b193499d5b5ef72cc47690563fa906c455f0c2a27c3bd709ae32bcfafb"],
      ["invalid/stat-over-total.json", "f6f76c7dd1e32e43a71966ed21ae53b479444028ffd784cd02205261bd4f0ab5"],
      ["invalid/subject-twice.json", "1db3ddb89fab1fb9ecb0164500ba9c42dec756bc35173595af6fa61174d69914"],
      ["invalid/tab-among-others.json", "5f0f5e504af0d9832cc40a100570b245e48f2f3e63bebd112a1184e8a5e1a9aa"],
      ["invalid/tabs-hold-a-card.json", "8ad53c76e5cfd1ce5a23f34e7ee3ba6700aba1259b8fdf29bd48b9975d4fd7a5"],
      ["invalid/tabs-hold-an-unknown-kind.json", "70525719ae1b5acb0ba62435380974b70abbdacdbefadbadc08d8cbbacc9db12"],
      ["invalid/tabs-together-footer.json", "3d0ab47217cf3998d8a5d6b221f6b0769c1790f6b9feb633484bd8de48d5c0af"],
      ["invalid/tabs-together-header.json", "f690c1f52d54850258b91de02a5e63c5b0ee66ef99f8df62537feed1eecbf97e"],
      ["invalid/tabs-together-inspector.json", "c80e0919e1d686be5e95271de4e99c29d9697911f3872a6e58ac1e05125e54fd"],
      ["invalid/tabs-together-off.json", "2ba6a7e39a061fdf01056d2d0eb50f30fe0015627f4b34091db4ce79408e7a4f"],
      ["invalid/tabs-together-on.json", "e0f6d406f92fdbfe0d87bbac2fd40734fbd52a66a9e28605d12d975c1bb46bcc"],
      ["invalid/tabs-together-unknown-kind.json", "fcf5dcce5292c7e325ae082311c18e41a92eafec48a1cdbe2fb1efe0642beb1c"],
      ["invalid/target-in-unknown-field.json", "5f5bbcfa054905f8dc89807312956bd9ef1d55be767629344f15c25668488991"],
      ["invalid/target-in-unknown-kind.json", "4284d97597b9b470dba45eada5dffcafac898a6e34b6003818941de385e6f6c5"],
      ["invalid/target-missing.json", "0f9ed34d8d0e0d0e2cd19ac48fab877d1907ff9a13df220dd3e51f310b1a530a"],
      ["invalid/target-wrong-kind.json", "e5974743bf7b9d53e9b912f21708c3e915a015fb07fbe22ab897c555b092ae23"],
      ["invalid/text-and-time.json", "7df26700a9da7ee111cfc5b15c6a7ef6becfbb0f47a42ffaa7037eea6d10e13f"],
      ["invalid/text-without-text-or-time.json", "9f4f7faebdb1594a9fdb62c0db4d22fc23187dcfef5bec0758401c6096078b9e"],
      ["invalid/toggle-unknown-kind.json", "26484f2b739314d862d416895e94e6b2d7cc735eedf737e7797daf4b54cb3e7a"],
      ["invalid/toggle-wrong-kind.json", "6cbe59818e2c031494dc53a197d3b68cffcd651a735602a8ac5d1b32f805cd3b"],
      ["invalid/tone-not-a-string.json", "e286e5f5efd118df66ed4b0ea499bea54d5305aa0068f27aed09c6a54d2823b9"],
      ["invalid/tracer-to-nothing.json", "1463b546f46818255e8f73a088b8883da57da6eff1fe23329ac9ac99df08e61e"],
      ["invalid/tracer-to-unknown-field.json", "4d90d90352f842548a841b134abe19a1eb4bc172c6457d8283bedda1ba97a222"],
      ["invalid/unknown-kind-key-not-string.json", "7a0e9c1abfc1d5972a3a27999632118a5e020d92e32ac3e0104fffe1392df0e1"],
      ["invalid/unknown-kind-key-with-space.json", "89ac019c303f7546b03ea5033a3c017e1910d305693113cce8b28fc219470956"],
      ["invalid/unknown-kind-no-key.json", "bf67cd6ac7e83f8e800eb31b2294589fe4423e54305f4bc79f7758d214232b91"],
      ["invalid/value-not-whole.json", "678845c4dd4e93c81cc3a3730900e8ec8eb60e2497b5edeb019de6b46b40a4d1"],
      ["invalid/wrong-schema.json", "045991a077969b6eda421e04c86b9c63fe1b01ce93267f52936c14ffe7fd3ced"],
      ["invalid.json", "58a0b5d39d386be3e26491f5d233ef52a10f75e40f413e0278b1bfa73d3ea0f2"],
      ["newer/unknown-action.json", "001438089d4f649b5414a57aceb96cd1a0e1f5bc0a2150002dba30474b4ce815"],
      ["newer/unknown-board-kind.json", "bcd09cdbe46ccd1225575879fd1ff9666fdf2665387c31c1c8d1e6ca34eec222"],
      ["newer/unknown-element-field.json", "686de1412cb8b71763fcb184362385b54a6a7b96f887fe6e1b162d780e840826"],
      ["newer/unknown-kind.json", "265c95c74e02b771246ce9f31850a398f1f92812ef3f6e496d618578857bd89d"],
      ["newer/unknown-mark.json", "392574dd6aa87f35b6c3a6f5bd72eb017a978d79884178b7eaaebd5a192bd6a4"],
      ["newer/unknown-named-value.json", "59c0e8e2a28320da11d1521794ef726980cd5d97379b43762e308e9527191f4d"],
      ["newer/unknown-placement.json", "3e059625b26a6d0af5c0fd74d59c888fd2cf1604102f44def2b172f4e16d8034"],
      ["newer/unknown-state.json", "70483f4f8105d4039e18a4c2661b1ccb36060c69d93864e00b461ebdea55836d"],
      ["newer/unknown-text-role.json", "5ae1972525e130f609274099832bda3cd3056a4255e53ec688f94786b5c9a7e6"],
      ["newer/unknown-tone.json", "b96361f405b4a58583821b8483afd8fb63b42defdbeda0c107ea4a985ce2e988"],
      ["newer/unknown-top-field.json", "3a5f0463c918e6123b6db4120ad8338ce6d6a501cce27724c9c2868d6cba6967"],
      ["newer.json", "50a1d3a9c14e71e696ca38a9cf1c793cf876ff98702c190f70da310729cca8bc"],
      ["valid/actions-and-selection.json", "2bd2eb390c921670593e3d78636b9ba13839416bbde1644c59e3ddbd40c67836"],
      ["valid/bars-and-marks.json", "03b64e2459b2fe66dfaa3349508c7c1edaa49e3538b7f1677d5957be1430f97b"],
      ["valid/containers.json", "b5c685afa08be2ef886a556656f31f6f5ab0d3ad278955603cf847c088cd9cba"],
      ["valid/labels-and-controls.json", "d2ab498a3c192ad4499a18f8be8e7f07080e9034222c43d4db10fbe9c424ef33"],
      ["valid/minimal.json", "dfc1db09548335179e09b4209e46fc04e9eed737638e8740e498b90b1f8e124c"],
      ["valid.json", "bb2cf3c692345607a3e2c9e753b55ada118fdcb049fdfe21f0d53ca1b9dcc30b"],
    ],
  ],
  [
    "board-index",
    [
      ["invalid/dot-led-repository-key.json", "ec097eb89bb2c52c8086b5c75a760fc5e66f544885ed9cbaf4f7d0325afb8aee"],
      ["invalid/key-too-long.json", "ef0895f14c34c5335f7a33f7d2b3bbfa4f222fb78e3217696de6af2296e7a68d"],
      [
        "invalid/key-twice-across-repositories.json",
        "e5b940afdde59a83e0148dad39e328568e1710cf8d82d49b83c463924a10371b",
      ],
      ["invalid/key-twice.json", "4366e04be6e09af90a8dadcb87606519bc597987c3c02af8ef07a1fb67568bae"],
      ["invalid/live-not-boolean.json", "3abfc46a84f0f06aa8ab6cb6e7f34a5339bee58e11705c81a5ed28b01d53e043"],
      ["invalid/no-documents.json", "d4f5b60cb95220ab9b3b9d3921f4dae841483347f2c124f29134eed99e17eff4"],
      ["invalid/no-revision.json", "0a67da02ab98542755bd983a308a5962513b7981a449cd90470e1093c5e9ea0d"],
      ["invalid/owner-too-long.json", "c418f6d2de73ff9d1d63273f0832b72b297ae0a136f1bbb9dc048ffd34bbdcb6"],
      ["invalid/relative-file.json", "598b64e40ae28db264616919f6c2c9d26077984d10a53771bbc23e5621b4e130"],
      ["invalid/repository-twice.json", "866d38a287b3d68e3125774622f08ca15475135300c345cd6fd5ce25d18c905b"],
      ["invalid/upper-case-revision.json", "3b9c2b52de5acc5ecb2947a8a58f44fdecd81b7bf941f57594e8e5504161e9d8"],
      ["invalid/wrong-schema.json", "b63cfcb389a808393870e842a8d4a8753ce3291156f046774b711364f9a62802"],
      ["invalid.json", "4981b28cdc89d3e2d72107e0d65f0db1303a456b22e3c75c7b336f5af949fc8f"],
      ["newer/unknown-board-kind.json", "aaa4bd0b656590dc4feea0617b01fb18895cde8683b52c7948740bac036d859f"],
      ["newer/unknown-field.json", "1258a0599f9ea653c53fe9d5471a970156244b7eb16819aae3f97595e996d7fd"],
      ["newer.json", "fdb4a51fe9c125e21ecee12887ff5bfd587a26e2ae16774ca1e8305eccb14416"],
      ["valid/empty.json", "a60dac6d90c1583978bdcd132d1d67e7aeb05b01ae9f275011135dcaa5a54b64"],
      ["valid/every-board-kind.json", "3e6938ecdd3397faa5bc399170136d844eae10713db1440ad24ab9e7cbd04bce"],
      ["valid/one-name-two-owners.json", "786f5fc919d961d8ecf19235e47618945fd53ca0b40b0a2d8efa24792a7fbe63"],
      ["valid.json", "4f73298b509f537336c683843b553e8ad56816ddc7353425a042767511aa5054"],
    ],
  ],
  [
    "board-tokens",
    [
      ["invalid/name-missing.json", "9fcf8dc8fb6c845816aae93e9995e81565a0332501b2c006e0565d5eaf705ff8"],
      ["invalid/name-twice.json", "b92329bc31674efaabc87f5e0919372f34c91313debf50a82d07510149ca7c46"],
      ["invalid/no-dark.json", "e36524273e83373525d533bff5c43c6435cf4ab885e310096cad8a051584d199"],
      ["invalid/title-not-string.json", "243742f7e49f36618fde89925b69efc49e483836b9a85b5951db12226dba262c"],
      ["invalid/upper-case-colour.json", "9fae2901104faa24eff355eb8c8c9424d682314ae1f5f36a78f5906bb675cc75"],
      ["invalid/wrong-schema.json", "4063be9d78c130208df818a1be836cb999a68960655443d661263771b0ebe87d"],
      ["invalid.json", "44097a09711774bd4d971830d8ea12cc3fd1d33f06f4253c2d0c3f62d84e86ae"],
      ["newer/unknown-field.json", "afdf19985a7250c1265fc4a5b38d717b89ca56bd676587243b8c9a121e977b27"],
      ["newer/unknown-tone.json", "126d167e5467bffd33822ff9ce3b3021c5693c01a761ac949bbc88a5a367be4f"],
      ["newer.json", "d60d48c079586321625458abfccf95446c95c06c9da0ef714b9f498a60616bc9"],
      ["valid/other-values.json", "5634ed500c234fe10007bfee04a9cf1c418f5525d3e59e75adb84ad7fb0a9803"],
      ["valid.json", "c3023fd8c5bab663fc3cd3c7b32dcab2da5a1f788310f3fbe602967163e2a2fb"],
    ],
  ],
]);
//endregion

//region The cases
describe("contract/fixtures/", () => {
  /** @type {Map<SchemaName, ValidateFunction>} */
  const validators = new Map();

  // One validator compiles each schema once, so a schema that does not compile fails every case of this file.
  before(() => {
    const ajv = createAjv();
    for (const name of NAMES) {
      validators.set(name, ajv.compile(schemas[name]));
    }
  });

  /**
   * The validator's errors for a document against a schema: none for a document the schema accepts.
   * @param {SchemaName} name
   * @param {Json} document
   * @returns {readonly ErrorObject[]}
   */
  const errorsOf = (name, document) => {
    const validate = validators.get(name);
    assert.ok(validate !== undefined, `${name}/1 was not compiled`);
    return validate(document) ? [] : [...(validate.errors ?? [])];
  };

  /**
   * Errors, as an assertion's words.
   * @param {readonly ErrorObject[]} errors
   * @returns {string}
   */
  const errorWords = (errors) =>
    errors.map((error) => `${error.keyword} at "${error.instancePath}" (${error.message ?? "no message"})`).join(", ");

  it("each folder's record lists its documents, each once, in the record's shape", () => {
    /** @type {string[]} */
    const faults = [];
    for (const name of NAMES) {
      for (const group of GROUPS) {
        const folder = `fixtures/${name}/${group}`;
        const record = readRecord(name, group);
        faults.push(...record.faults);
        const listed = record.entries.map((entry) => entry.file);
        const present = listJson(folder);
        for (const file of present) {
          if (!listed.includes(file)) {
            faults.push(`contract/${folder}/${file} has no entry in contract/${folder}.json`);
          }
        }
        listed.forEach((file, index) => {
          if (!present.includes(file)) {
            faults.push(`contract/${folder}.json lists ${file}, which contract/${folder}/ does not hold`);
          }
          if (listed.indexOf(file) !== index) {
            faults.push(`contract/${folder}.json lists ${file} more than once`);
          }
        });
      }
    }
    assert.deepEqual(
      faults,
      [],
      "each folder of documents has a record with one entry per document, in the record's shape, and the tree has: " +
        faults.join("; "),
    );
  });

  it("every valid document passes its schema and breaks no rule beyond it", () => {
    /** @type {(readonly [SchemaName, string])[]} */
    const documents = NAMES.flatMap((name) =>
      listJson(`fixtures/${name}/valid`).map(
        (file) => /** @type {const} */ ([name, `fixtures/${name}/valid/${file}`]),
      ),
    );
    // A fixture board's expected board-elements/1 document is held as a valid document is.
    for (const path of expectedDocuments()) {
      documents.push(["board-elements", path]);
    }
    /** @type {string[]} */
    const faults = [];
    for (const [name, path] of documents) {
      const document = readContractJson(path);
      const errors = errorsOf(name, document);
      if (errors.length > 0) {
        faults.push(`contract/${path} fails ${name}/1: ${errorWords(errors)}`);
      }
      const problems = problemsOf(name, document);
      if (problems.length > 0) {
        faults.push(`contract/${path} breaks ${problemWords(problems)}`);
      }
    }
    assert.deepEqual(
      faults,
      [],
      `a valid document passes its schema and breaks no rule beyond it, and the tree has: ${faults.join("; ")}`,
    );
  });

  it("every invalid document is refused exactly as its record says", () => {
    /** @type {string[]} */
    const faults = [];
    for (const name of NAMES) {
      for (const entry of readRecord(name, "invalid").entries) {
        const path = `fixtures/${name}/invalid/${entry.file}`;
        const document = readContractJson(path);
        const errors = errorsOf(name, document);
        const at = entry.at ?? "";
        if (entry.keyword !== undefined) {
          // A schema keyword: an error carries it at the record's place, and every error lies there or below.
          faults.push(...refusalFaults(errors, entry.keyword, at).map((fault) => `contract/${path}: ${fault}`));
          continue;
        }
        // A rule beyond the schema: the schema accepts the document, or refuses it only where its record says it
        // is newer, and the rule's check finds that one break.
        if (entry.newer !== undefined) {
          faults.push(...newerFaults(errors, entry.newer).map((fault) => `contract/${path}: ${fault}`));
        } else if (errors.length > 0) {
          faults.push(
            `contract/${path} breaks the rule ${entry.rule} and should pass ${name}/1: ${errorWords(errors)}`,
          );
        }
        const problems = problemsOf(name, document);
        const first = problems[0];
        if (problems.length !== 1 || first === undefined || first.rule !== entry.rule || first.at !== at) {
          faults.push(
            `contract/${path} should break ${entry.rule} at "${at}" and nothing else, and it breaks: ` +
              (problemWords(problems) || "nothing"),
          );
        }
      }
    }
    assert.deepEqual(
      faults,
      [],
      "an invalid document fails its schema by its record's keyword at its record's place, or breaks its record's " +
        "rule beyond the schema at that place and nothing else, failing its schema only where its record says it is " +
        `newer, and the tree has: ${faults.join("; ")}`,
    );
  });

  const newerCase =
    "every newer document fails its schema only where its record says it is newer, and breaks no rule beyond it";
  it(newerCase, () => {
    /** @type {string[]} */
    const faults = [];
    for (const name of NAMES) {
      for (const entry of readRecord(name, "newer").entries) {
        const path = `fixtures/${name}/newer/${entry.file}`;
        const document = readContractJson(path);
        const places = entry.newer ?? [];
        faults.push(...newerFaults(errorsOf(name, document), places).map((fault) => `contract/${path}: ${fault}`));
        const problems = problemsOf(name, document);
        if (problems.length > 0) {
          faults.push(`contract/${path} breaks ${problemWords(problems)}`);
        }
      }
    }
    assert.deepEqual(
      faults,
      [],
      "a newer document is one a later writer of the same major may write: its schema refuses it only at the places " +
        `its record names, and it breaks no rule beyond the schema; and the tree has: ${faults.join("; ")}`,
    );
  });

  const coverageCase =
    "every term, shared field, placement, action and board kind, and every field of every form of the three " +
    "schemas, stands in a valid document";
  it(coverageCase, () => {
    const schema = schemas["board-elements"];
    /** @type {Set<string>} */
    const elements = new Set();
    /** @type {Set<string>} */
    const marks = new Set();
    /** @type {Set<string>} */
    const actions = new Set();
    /** @type {Set<string>} */
    const placements = new Set();
    /** @type {Set<string>} */
    const fields = new Set();
    /** @type {Set<string>} */
    const boards = new Set();
    // The fields written for each form, by the name of its definition: an element and a mark by its kind, an action
    // and a placement by their kind's definition, common by every element, what an element holds by its form's
    // definition, and the top level by "".
    /** @type {Map<string, Set<string>>} */
    const written = new Map();
    /**
     * Notes the fields an object of a form writes; an object of no form that the schema names is not noted.
     * @param {string | undefined} form
     * @param {Json | undefined} object
     */
    const note = (form, object) => {
      if (form !== undefined) {
        noteIn(written, form, object);
      }
    };
    /**
     * The kind an object names, if it names one.
     * @param {Json | undefined} value
     * @returns {string | undefined}
     */
    const kindOf = (value) => (isObject(value) && typeof value.kind === "string" ? value.kind : undefined);
    for (const file of listJson("fixtures/board-elements/valid")) {
      const document = readContractJson(`fixtures/board-elements/valid/${file}`);
      const board = kindOf(document);
      if (board !== undefined) {
        boards.add(board);
      }
      note("", document);
      for (const entry of listOf(isObject(document) ? document.inspector : undefined)) {
        note("inspectorEntry", entry);
      }
      for (const { element } of elementsOf(document, major)) {
        const kind = kindOf(element);
        if (kind !== undefined) {
          elements.add(kind);
        }
        note(kind, element);
        note("common", element);
        note("point", element.at);
        note("extent", element.size);
        for (const point of listOf(element.points)) {
          note("point", point);
        }
        const actionKind = kindOf(element.action);
        note(actionKind === undefined ? undefined : `action-${actionKind}`, element.action);
        const placeKind = kindOf(element.place);
        note(placeKind === undefined ? undefined : `placement-${placeKind}`, element.place);
        for (const [field, form] of /** @type {const} */ ([
          ["parts", "part"],
          ["slots", "slot"],
          ["steps", "step"],
        ])) {
          for (const entry of listOf(element[field])) {
            note(form, entry);
          }
        }
        note("pillSide", element.first);
        note("pillSide", element.second);
        for (const field of SHARED_FIELDS) {
          if (element[field] !== undefined) {
            fields.add(field);
          }
        }
        for (const mark of listOf(element.marks)) {
          const markKind = kindOf(mark);
          if (markKind !== undefined) {
            marks.add(markKind);
          }
          note(markKind, mark);
        }
        const action = kindOf(element.action);
        if (action !== undefined) {
          actions.add(action);
        }
        // A writer never writes a default, so the column is a Group that leaves place out.
        const placement = kind === "Group" && element.place === undefined ? "column" : kindOf(element.place);
        if (placement !== undefined) {
          placements.add(placement);
        }
      }
    }
    /** @type {readonly (readonly [string, readonly string[], ReadonlySet<string>])[]} */
    const wanted = [
      ["kind of element", kindsOf(schema, "element"), elements],
      ["mark", kindsOf(schema, "mark"), marks],
      ["action", kindsOf(schema, "action"), actions],
      ["placement", major.placements, placements],
      ["shared field", SHARED_FIELDS, fields],
      ["board kind", schema.properties?.kind?.enum ?? [], boards],
    ];
    /** @type {string[]} */
    const missing = [];
    for (const [what, all, used] of wanted) {
      assert.ok(all.length > 0, `board-elements/1 names no ${what}`);
      for (const one of all) {
        if (!used.has(one)) {
          missing.push(`the ${what} ${one}`);
        }
      }
    }
    // The forms of board-index/1 and board-tokens/1, by where their objects stand in a valid document.
    /** @type {Map<string, Set<string>>} */
    const indexFields = new Map();
    for (const file of listJson("fixtures/board-index/valid")) {
      const document = readContractJson(`fixtures/board-index/valid/${file}`);
      noteIn(indexFields, "", document);
      for (const repository of listOf(isObject(document) ? document.repositories : undefined)) {
        noteIn(indexFields, "repository", repository);
        for (const board of listOf(isObject(repository) ? repository.boards : undefined)) {
          noteIn(indexFields, "board", board);
          for (const entry of listOf(isObject(board) ? board.documents : undefined)) {
            noteIn(indexFields, "document", entry);
          }
        }
      }
    }
    /** @type {Map<string, Set<string>>} */
    const tokenFields = new Map();
    for (const file of listJson("fixtures/board-tokens/valid")) {
      const document = readContractJson(`fixtures/board-tokens/valid/${file}`);
      noteIn(tokenFields, "", document);
      for (const [list, form] of /** @type {const} */ ([
        ["tones", "tone"],
        ["textRoles", "textRole"],
        ["states", "state"],
      ])) {
        for (const entry of listOf(isObject(document) ? document[list] : undefined)) {
          noteIn(tokenFields, form, entry);
        }
      }
    }
    missing.push(...unwritten(schemas["board-index"], indexFields, "board-index"));
    missing.push(...unwritten(schemas["board-tokens"], tokenFields, "board-tokens"));
    missing.push(...unwritten(schema, written, "board-elements"));
    assert.deepEqual(
      missing,
      [],
      "every kind of element, mark, action, placement, shared field and board kind of board-elements/1, and every " +
        "field of every form of the three schemas, save the column placement's kind, which a writer never writes, " +
        `stands in at least one valid document, and none holds: ${missing.join(", ")}`,
    );
  });

  it("every refusal keyword and every rule beyond the schema is refused at least once", () => {
    /** @type {string[]} */
    const missing = [];
    for (const name of NAMES) {
      /** @type {Set<string>} */
      const refused = new Set();
      /** @type {Set<string>} */
      const broken = new Set();
      for (const group of /** @type {const} */ (["invalid", "newer"])) {
        for (const entry of readRecord(name, group).entries) {
          const document = readContractJson(`fixtures/${name}/${group}/${entry.file}`);
          for (const error of errorsOf(name, document)) {
            refused.add(error.keyword);
          }
          if (group === "invalid" && entry.rule !== undefined) {
            broken.add(entry.rule);
          }
        }
      }
      for (const keyword of refusalsIn(schemas[name])) {
        if (!refused.has(keyword)) {
          missing.push(`${name}/1's keyword ${keyword}`);
        }
      }
      for (const rule of RULES[name]) {
        if (!broken.has(rule)) {
          missing.push(`${name}/1's rule ${rule}`);
        }
      }
    }
    assert.deepEqual(
      missing,
      [],
      "each keyword a schema refuses a document by is refused by an invalid or a newer document, and each rule " +
        `beyond a schema is broken by an invalid one, and no document refuses: ${missing.join(", ")}`,
    );
  });

  it("the fixture boards' index is valid and names its documents as they stand", () => {
    const index = readContractJson("fixtures/boards/index.json");
    const errors = errorsOf("board-index", index);
    assert.deepEqual(
      errors,
      [],
      `contract/fixtures/boards/index.json is a valid board-index/1 document, and it has: ${errorWords(errors)}`,
    );
    const problems = indexProblems(index);
    assert.deepEqual(
      problems,
      [],
      `contract/fixtures/boards/index.json breaks no rule beyond board-index/1, and it breaks: ` +
        problemWords(problems),
    );
    /** @type {string[]} */
    const faults = [];
    for (const { key, revision } of documentsOf(index)) {
      const path = `fixtures/boards/${key}`;
      if (!existsSync(contractUrl(path))) {
        faults.push(`the index names ${key}, and contract/${path} is missing`);
        continue;
      }
      const actual = sha256(readContractBytes(path));
      if (revision !== actual) {
        faults.push(`the index gives ${key} the revision ${String(revision)}, and its bytes have ${actual}`);
      }
    }
    assert.deepEqual(
      faults,
      [],
      "each data document the fixture boards' index names stands under contract/fixtures/boards/ at its key, and " +
        `its revision is the SHA-256 of its bytes, and the tree has: ${faults.join("; ")}`,
    );
  });

  const namesCase =
    "under contract/fixtures/, no name begins with a dot, the fixture boards hold only what their index names, and " +
    "each has its one expected document";
  it(namesCase, () => {
    /** @type {string[]} */
    const faults = [];
    // GitHub's Pages workflow leaves every name that begins with a dot out of a site's archive.
    for (const name of walk("fixtures").names) {
      if (name.split("/").some((segment) => segment.startsWith("."))) {
        faults.push(`contract/fixtures/${name} has a name that begins with a dot`);
      }
    }
    const index = readContractJson("fixtures/boards/index.json");
    const keys = documentsOf(index).map((entry) => entry.key);
    for (const file of walk("fixtures/boards").files) {
      if (file !== "index.json" && !keys.includes(file)) {
        faults.push(`contract/fixtures/boards/${file} is neither the index nor a document the index names`);
      }
    }
    // A board has one expected document, at the key of its first data document, the one that names the board.
    const firstKeys = firstKeysOf(index);
    if (existsSync(contractUrl("fixtures/expected/"))) {
      for (const file of walk("fixtures/expected").files) {
        if (!firstKeys.includes(file)) {
          faults.push(
            `contract/fixtures/expected/${file} stands under no key of a board's first data document in the index`,
          );
        }
      }
    }
    for (const key of firstKeys) {
      if (!existsSync(contractUrl(`fixtures/expected/${key}`))) {
        faults.push(`the fixture board named by ${key} has no expected document at contract/fixtures/expected/${key}`);
      }
    }
    assert.deepEqual(
      faults,
      [],
      "no name under contract/fixtures/ begins with a dot, the fixture boards hold their index and the documents it " +
        "names alone, and each board has its one expected document, at the key of its first data document, and the " +
        `tree has: ${faults.join("; ")}`,
    );
  });

  it("every valid document is written as a writer of its major writes it", () => {
    /** @type {(readonly [SchemaName, string])[]} */
    const documents = [];
    for (const name of /** @type {const} */ (["board-elements", "board-index"])) {
      for (const file of listJson(`fixtures/${name}/valid`)) {
        documents.push([name, `fixtures/${name}/valid/${file}`]);
      }
    }
    documents.push(["board-index", "fixtures/boards/index.json"]);
    for (const path of expectedDocuments()) {
      documents.push(["board-elements", path]);
    }
    /** @type {string[]} */
    const faults = [];
    for (const [name, path] of documents) {
      const found = writerFaults(readContractJson(path), schemas[name]);
      faults.push(...found.map((fault) => `contract/${path}: ${fault}`));
    }
    assert.deepEqual(
      faults,
      [],
      "a writer writes kind first in every element, mark, action and placement, and leaves out every field at the " +
        "default its schema states and every tone of a mark, a part, a slot or a side at the tone of the element " +
        `that holds it, and the tree has: ${faults.join("; ")}`,
    );
  });

  it("each schema's folder of documents holds exactly the files the contract lists, byte for byte", () => {
    /** @type {string[]} */
    const faults = [];
    for (const name of NAMES) {
      const listed = new Map(MANIFEST.get(name) ?? []);
      const present = walk(`fixtures/${name}`).files;
      for (const file of present) {
        const recorded = listed.get(file);
        const actual = sha256(readContractBytes(`fixtures/${name}/${file}`));
        if (recorded === undefined) {
          faults.push(`contract/fixtures/${name}/${file} is not in the list`);
        } else if (recorded !== actual) {
          faults.push(`contract/fixtures/${name}/${file} has the SHA-256 ${actual}, and the list gives ${recorded}`);
        }
      }
      for (const file of listed.keys()) {
        if (!present.includes(file)) {
          faults.push(`the list gives contract/fixtures/${name}/${file}, which is missing`);
        }
      }
    }
    assert.deepEqual(
      faults,
      [],
      "each folder of documents under contract/fixtures/ holds the files the list gives, each with the SHA-256 the " +
        `list gives, and no other, and the tree has: ${faults.join("; ")}`,
    );
  });

  it("the helper reads an entry whose kind is a string as an element, and its key only when it is a string", () => {
    /**
     * A board-elements/1 document of a work board whose header holds the elements given.
     * @param {readonly Json[]} header
     * @returns {Json}
     */
    const boardOf = (header) => ({ schema: "board-elements/1", kind: "work-board", title: "A board", header });

    // An element with a kind and no key is an element of its kind, read for what its kind holds.
    const unkeyed = boardOf([
      {
        kind: "Group",
        children: [
          { kind: "Chip", key: "fact", text: "One" },
          { kind: "Chip", key: "fact", text: "Two" },
        ],
      },
    ]);
    assert.deepEqual(
      elementsOf(unkeyed, major).map((placed) => placed.at),
      ["/header/0", "/header/0/children/0", "/header/0/children/1"],
      "a Group with no key is among the elements the helper reads, before the elements it holds",
    );
    assert.deepEqual(
      elementProblems(unkeyed, major).map((problem) => [problem.rule, problem.at]),
      [["key-once", "/header/0/children/1/key"]],
      "a key that stands twice inside an element with no key is found by key-once",
    );

    // A key that is no string is no key: it is not counted.
    const numbered = boardOf([
      { kind: "Chip", key: 7, text: "One" },
      { kind: "Chip", key: 7, text: "Two" },
    ]);
    assert.equal(elementsOf(numbered, major).length, 2, "an element whose key is a number is an element");
    assert.deepEqual(
      elementProblems(numbered, major),
      [],
      "a key that is a number is no key in the count of key-once",
    );

    // An element of a kind the major does not hold, with no key, is no Tab.
    const gauged = boardOf([
      { kind: "Tab", key: "tab-one", text: "One" },
      { kind: "Gauge" },
    ]);
    assert.deepEqual(
      elementProblems(gauged, major).map((problem) => [problem.rule, problem.at]),
      [["tabs-together", "/header/1"]],
      "a Gauge with no key in a list that holds a Tab is the first element that is not a Tab",
    );
  });
});
//endregion
