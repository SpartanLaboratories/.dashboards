# The contract

`contract/` states the form of the documents the modules exchange or are held to. It is data only: both toolchains
read it as files, and it has no build module and no version line of its own. Each language writes its types of the
documents by hand and is held to the same schemas and the same documents; nothing is generated from the schemas.

The contract is Experimental through the first releases, as the design's
[section 9](../docs/plans/1-contract-and-dashboards-js/architecture.md#9-extension-and-stability) says: until it
graduates, an incompatible change may be made under the same major ([The rule for versions](#the-rule-for-versions)).

## The folders

| Folder | What it holds |
|---|---|
| [`schema/`](schema/) | the JSON Schemas, one folder per schema and one file per major: [`board-elements/1.schema.json`](schema/board-elements/1.schema.json), [`board-index/1.schema.json`](schema/board-index/1.schema.json) and [`board-tokens/1.schema.json`](schema/board-tokens/1.schema.json) |
| [`tokens/`](tokens/) | the token sets and the palette, as one document, [`tokens.json`](tokens/tokens.json) |
| [`fixtures/`](fixtures/) | the documents every module is tested against: valid, invalid and newer documents for each schema, and the fixture boards, in `boards/`, with each one's expected document, in `expected/` |
| [`vocabulary/`](vocabulary/) | a pinned copy of SpartanUI's vocabulary, [`ui.md`](vocabulary/ui.md), and the record of where it was copied from, [`source.json`](vocabulary/source.json) |

## The schemas

- Every schema is JSON Schema 2020-12 and uses its core alone, a closed list of keywords: `$schema` and `$id`, at the
  root alone; `$defs`, and `$ref` to a place in the same schema; the annotations `title`, `description`, `$comment` and
  `default`; `properties`, `items`, and `oneOf` only beside the `discriminator` keyword that tells the kinds of a union
  apart; and the keywords that refuse a document, `type`, `required`, `additionalProperties`, `unevaluatedProperties`,
  `enum`, `const`, `discriminator`, `pattern`, `maxLength`, `minimum` and `minItems`. A keyword outside the list, such
  as `format` or another bound, enters the contract only with a change to the list and a document it refuses. A time and
  an address are held by a `pattern`, which every validator applies.
- A `pattern` is an ECMA-262 regular expression, as JSON Schema 2020-12 defines it: `\s` matches ECMA-262's white space
  and line terminators (tab, line tab, form feed, space, no-break space, U+FEFF, every space separator of Unicode, line
  feed, carriage return, and the line and paragraph separators), and `\S` any other character. A reader on another
  engine applies that meaning: Java's `java.util.regex` reads `\s` otherwise, with or without its Unicode class.
- A schema's `$id` is the address the project site would give the file, such as
  `https://spartanlaboratories.github.io/.dashboards/contract/schema/board-elements/1.schema.json`. It is an
  identifier: nothing fetches it.
- A default that is one value is stated as its field's `default`, so that the tests and both languages read each
  default from one place. A default that depends on the element is stated in words, in the field's `description` and
  [below](#a-board-elements1-document).
- No schema refers to another: a document is checked with its one schema, and one schema's major moves without
  another's. Where two schemas must agree, on the key of a data document, on the board kinds and on the names of the
  token sets, a test holds them equal.
- The tests hold each schema to its own rules: every object form closed, every field's form stated, each type as one
  type, every number whole; its required fields, bounds, named values, references and patterns, each pattern with
  values it accepts and refuses, and its defaults, each at the value its list gives and a value its field accepts,
  against lists in [`schema.test.js`](../dashboards-js/test/gating/contract/schema.test.js), which change with the
  schema.

## The rule for versions

- **A document names its schema**, in a required top-level field, `"schema": "<name>/<major>"`, such as
  `"schema": "board-elements/1"`. The contract has no version line: a schema's major is its version, and each
  module's release says which majors it reads and writes.
- **A writer** writes only what its major's schema states, `kind` first in every element, mark, action and
  placement, and leaves out every field at its default. A field at its default is never written as `null`.
- **A reader** accepts its major and refuses a document of another schema or of another major whole. Within its
  major it:
  - ignores a field, a mark, an action or a placement it does not know;
  - ignores `at` and `size` on a child of a Group whose placement it does not know, placing the children in a column;
  - takes the default for a tone, a text role or a state it does not know, and for another value it does not know of
    a field that takes one of a set of names (a Box's `corners`, a Line's `heads`, a step's `status`); a value of such
    a field that is no string is no name, and is refused as a field of the wrong type;
  - hands off a board of a kind it does not know in the index, and draws a `board-elements/1` document of a board
    kind it does not know as it draws any other;
  - draws an element of a kind it does not know as one line, "This part could not be drawn from the board's data;
    the rest of the board is unaffected.", and keeps the rest of the document; of such an element it reads its kind
    and its key alone, and of every element only the fields its kind takes, as
    [the rules beyond the schemas](#the-rules-beyond-the-schemas) say; it refuses one whose key is missing, is no
    string or holds white space, at the element, as it refuses an element of a kind it knows with such a key;
  - refuses a document that breaks a [rule beyond the schemas](#the-rules-beyond-the-schemas), or a requirement the
    schema states of what the reader knows: a missing key, a field of the wrong type, a number that is not whole, a
    time or an address of the wrong form, the top level's `tabs` or `legends` holding an entry of another kind than
    Tab or Legend, refused at the entry's `kind`.
- **A schema states what a writer of its major writes**, so it refuses what a later writer of the same major may add.
  The [newer documents](#the-documents-to-test-against) are those a reader accepts and the schema refuses; the
  invalid documents are those every reader refuses.
- **Growth within a major is additive**: an optional field, a mark, an action, a placement, a tone, a text role, a
  state, a value of a field that takes one of a set of names, or a board kind; and a kind of element, once its term
  is in SpartanUI's vocabulary. An older reader ignores each, takes the default for it, hands it off or draws it as
  the one line above. A writer that adds a kind or a field names a key that stands only inside it from inside it
  alone, so that an older reader, which reads neither, finds every key the rules look for.
- **An incompatible change is a new major**: a field removed, renamed or made required, or a meaning changed. The new
  major is a new file, `schema/<name>/2.schema.json`, beside the first, whose documents stay until no module reads
  that major.
- **While the contract is Experimental**, an incompatible change is made under the same major instead, in one commit
  with both languages' types, the documents of `fixtures/` and each fixture board's expected `board-elements/1`
  document. The contract graduates once the Compose applications have drawn every kind on the organization's own
  boards, and binds as Stable Core from the `1.0.0` of modules 1 and 2.
- **One contract, four version lines.** A change to the contract lands in one commit with every module that reads or
  writes it, and moves the version of each module whose consumer would see a difference.

## A `board-elements/1` document

A `board-elements/1` document is one board as elements of SpartanUI's vocabulary, with no look: no size in pixels, no
font and no colour. [`schema/board-elements/1.schema.json`](schema/board-elements/1.schema.json) gives every kind's
fields; this section gives the form in short.

**The top level** is closed:

| Field | Holds | Required |
|---|---|---|
| `schema` | `"board-elements/1"` | yes |
| `kind` | the kind of board: `plan-board`, `work-board` or `org-work-board` | yes |
| `title` | the board's title | yes |
| `header` | the header's facts, a list of elements | no |
| `tabs` | the board's Tabs, each Tab's elements in it | no |
| `inspector` | the inspector's entry for each selection key: its `subject`, its heading as `text`, and its `children` | no |
| `legends` | the board's Legends | no |
| `footer` | the footer, a list of elements | no |

**The kind.** Every element, mark, action and placement names its kind in a `kind` field, written first. At the top
level, which is none of these, `kind` names the kind of board.

**An element** is its `kind` and its `key`, then, only where they differ from their defaults, the shared fields and
the fields its own kind adds:

| Field | Form | Default | Taken by |
|---|---|---|---|
| `key` | a string of one character or more, none of them white space | none: required | every element |
| `tone` | a tone name of the [token sets](#the-token-sets) | `neutral` | every element |
| `state` | `planned` or `live` | `live` | every element |
| `subject` | a selection key | none | every element |
| `at` | `{x, y}`, whole numbers from 0 | none | a child of a Group placed as a canvas, where it is required |
| `size` | `{width, height}`, whole numbers from 1 | the element's own measure | a child of a Group placed as a canvas |
| `marks` | a list of marks | none | every element |
| `action` | one action | none | every element |
| `text` | a string | none | the kinds whose definition names it |
| `time` | a time | none | Text |
| `place` | one placement | a column, `{"kind": "column"}` | Group |
| `children` | a list of elements | none | the kinds whose definition names it |

- **The key.** Every element carries one: used once in its document, and the same in every document written while the
  element is the same element, so that what is open on a board survives a rewrite. A writer makes a key from the data's
  own identities, never from a position. The parts of a bar (its parts, slots and steps) carry keys of the same form,
  counted with the elements' keys. The pieces of one sentence that have no identity of their own, such as those of a
  text with code and references in it, are numbered from 1 under the sentence's key. An entry of a list whose entries
  have no identity in the data is numbered from 1 under the key of what holds the list.
- **The defaults that depend on the element** are stated in words alone, and the field is left out to take them: a
  `size` is the element's own measure; a Line with no `points` is a short horizontal Line; and the tone of a mark, a
  part, a slot or a side of a DualStatePill is the tone of the element that holds it.
- **The 31 kinds of element** are Box, Text, Image, Line, Group, Panel, Card, TextBoard, Cell, Row, Orbit, Tab,
  Disclosure, Tile, CodeBlock, Label, Pill, Chip, Badge, Tag, CodeLabel, DualStatePill, Bar, ShareBar, SlotBar,
  StatBar, StepBar, Timeline, Legend, Switch and Button. A kind that does not take a field refuses it: a Text holds no
  children, a Group no text. Mixed text, such as a sentence that holds code, is a Group placed as a wrapping line of
  Text and CodeLabel children.
- **What a Tab, a Disclosure and a Switch show is in the document.** A list whose elements are Tabs is a tablist, the
  first Tab shown until a `showTab` action shows another; the top level's `tabs` is the board's tablist. A Disclosure
  has its heading, its body and whether it starts open. A Switch has its label, its starting position and what it
  shows in each position, `offChildren` and `onChildren`.

**The marks.** Of the vocabulary's 38 terms, 31 are kinds of element and 7 are kinds of mark. A mark is an entry of an
element's `marks`, never a child, so that a reader that does not know a mark draws the element without it.

| Mark | Stands on | Its fields |
|---|---|---|
| `Ring`, `Pulse`, `RingPulse`, `FillPulse`, `FullPulse` | the element it marks | `tone` |
| `Arrow` | the element it starts from | `to`, required: the key of the element it ends at; `tone` |
| `Tracer` | the element it starts from, a summary figure | `to`, required: the key of the element, part, slot or step the figure was drawn from; `text`, required: the value it carries; `tone` |

**The actions.** An element carries at most one. Each value an action carries is written in the document (a key, an
address, a file's path or, for `setSwitch`, a position), so an action never needs the board's data. A reader treats an
action it does not know as none.

| Action | Its fields, all required | What it does |
|---|---|---|
| `select` | `keys`, at least one selection key | replaces the selection with these keys |
| `showTab` | `target`, a Tab's key | shows that Tab in its place, in place of the one shown |
| `toggle` | `target`, a Disclosure's key | shows or hides that Disclosure's body |
| `setSwitch` | `target`, a Switch's key; `on`, a boolean | sets that Switch to the position |
| `openBoard` | `board`, the key of a board's first data document in the index | opens that board |
| `openLink` | `href`, an absolute `https:` or `http:` address | opens the address |
| `openFile` | `path`, a file of the board's own repository, by its path there with `/` between its segments and no backslash | opens or names the file |

An element may also name one selection key, its `subject`, and is marked while the selection holds that key. Nothing is
implied between the two: an element that both shows a key and chooses it carries both. A selection key is an issue's
`<owner>/<name>#<n>`, a Row's `row:<id>`, an option's `option:<row>/<id>`, a section of a document's
`section:<path>#<anchor>`, the statements of an as-built state `statements:<state>`, a stage's `stage:<id>`, or
`stage:at/<n>` for one with no id, a Row at a stage `cell:<row>/<stage>`, the test classes of one set linked to a Row
`tests:<row>/<set>`, a test class's `test:<list>/<what it is known by>`, an entry of the consequences
`consequence:<section>/<n>`, a new interface or abstract class of an ABI dump `seam:<dump>/<name>`, or
`seam:at/<n>/<name>` for one of a dump with no path, a folder's `folder:<path>` and a file's `file:<path>`, a day's
`day:<date>`, or, on a board of several repositories, a repository's day `day:<owner>/<name>:<date>` or its week
`week:<owner>/<name>:<YYYY>-W<ww>`; the schema holds it only to a string with a character other than white space, so
that a board may add a form of key without a new major.

**The placements**, on a Group alone. A reader that does not know a placement uses a column, and ignores the `at` and
`size` its children carry.

| Placement | Its fields |
|---|---|
| `column` | none: the default, which a writer leaves out |
| `wrap` | none: a wrapping line |
| `grid` | `columns`, required: a whole number from 1 |
| `canvas` | `width` and `height`, required: whole numbers from 1; each child carries `at` and may carry `size` |

**Numbers and times.** Every number is a whole number: a fraction prints differently in JavaScript, on the JVM and on
Wasm, so a document read and written again would change. A time is a whole-second UTC stamp, such as
`2026-12-20T14:07:00Z`, that names an instant, a day of the Gregorian calendar (29 February only in a leap year, 0000
among them), an hour from 00 to 23 and a minute and a second from 00 to 59: `2026-02-30T14:07:00Z`,
`2026-12-20T24:00:00Z` and `2026-12-31T23:59:60Z` are refused. A writer cuts the milliseconds, and each renderer shows a
time in its reader's zone.

## The rules beyond the schemas

JSON Schema cannot state these. Each is a named rule of the contract, which both languages' readers apply and refuse
alike, and each of whose branches an invalid document breaks, at the place that branch names. A refusal names the
rule's id and the place, a JSON Pointer (RFC 6901).

For `board-elements/1`:

| Rule | A document breaks it when | The place it names |
|---|---|---|
| `key-once` | a key stands more than once among the keys of the elements and of the bars' parts, slots and steps | each place of the key after its first, in the order of keys below |
| `key-target` | a `showTab`, `toggle` or `setSwitch` action, or an Arrow, names a key that no element of the document carries; or a Tracer names a key that no element, part, slot or step of the document carries | the action's `target`, or the mark's `to` |
| `target-kind` | a `showTab` names an element that is not a Tab, a `toggle` one that is not a Disclosure, a `setSwitch` one that is not a Switch | the action's `target` |
| `tabs-together` | a list of elements (`header`, `footer`, an element's `children`, `offChildren` or `onChildren`, an inspector entry's `children`) holds a Tab and an element of another kind | the first element that is not a Tab |
| `canvas-place` | a child of a Group placed as a canvas carries no `at`, or an element that is no such child carries `at` or `size`, unless it is a child of a Group whose placement the reader does not know | the child, or its `at` or `size` |
| `text-or-time` | a Text holds both `text` and `time`, or neither | the Text |
| `bar-bounds` | a StatBar's `value` is above its `total`, or a SlotBar holds more slots than its `max` | the `value`, or the `slots` |
| `subject-once` | the inspector holds two entries for one selection key | the second entry's `subject` |

**The order of keys.** Where `key-once` names a key's later places, the places are taken in this order, whatever order a
document writes an object's fields in: the top level's `header`, `tabs`, `inspector` (each entry's `children`),
`legends` and `footer`, in that order; the entries of a list in their order; each element before what it holds; and in
an element, its own `key`, then what its kind takes: the keys of a bar's `parts`, `slots` or `steps`, or the elements
of its `children`, or of its `offChildren` and then its `onChildren`. No kind takes more than one of these, a Switch's
two lists aside. JSON leaves the order of an object's fields open, so the place a rule names does not depend on it: a
document and the same document with its fields in another order are refused alike.

**An element of a kind the reader does not know** is drawn as one line, and the rules read of it its kind and its key
alone. Its key is counted by `key-once`, at its place in the order of keys, and found by `key-target`, so an action, an
Arrow or a Tracer may name it; it is no Tab, no Disclosure and no Switch, so `tabs-together` and `target-kind` read it
as an element of another kind. Nothing else of it is read: not its other fields, its marks or its action, and nothing
it holds, so no key inside it is counted or found and no rule is checked inside it. Such an element whose key is
missing, is no string or holds white space is refused at the element, as an element of a kind the reader knows with
such a key is; and one that stands in the top level's `tabs` or `legends` is refused at its `kind`, at
`/tabs/<n>/kind` or `/legends/<n>/kind`, as an entry of any other kind than Tab or Legend there is. **A field the
reader does not know** is read the same way: a reader reads of an element the fields its kind takes and no other, so a
list of elements or of parts in a field its kind does not take is not read, and no key in it is counted or found. A
later writer of the major that adds a kind or a field therefore names a key that stands only inside it from inside it
alone.

For `board-index/1`:

| Rule | A document breaks it when | The place it names |
|---|---|---|
| `document-key-once` | a data document's key stands twice in the index, in one repository or in two | the second `key` |
| `repository-once` | a repository stands twice: its owner and its name compared together, whatever their case, so that one name under two owners is two repositories | the second repository |

For `board-tokens/1`:

| Rule | A document breaks it when | The place it names |
|---|---|---|
| `names-once` | a tone, text role or state name of the major stands twice, or not at all | the second name, or the array that lacks one |

A name the major does not hold is newer, not a break of `names-once`.

## The documents under one address

A set of boards is an index and the data documents it names, as files under one address: a folder on Windows, Linux
or macOS, a static host such as the project site, or an HTTP server on the machine that answers only reads. The same
files are read the same way from each.

- **The index** is `index.json` at the root of the address, a `board-index/1` document. It lists, per repository,
  each board's kind and title, the data documents it is made from, where its HTML board is on the machine, and
  whether it follows a live run. The address always ends in `/`, so that a key resolved against it keeps every
  segment.
- **Each data document** stands under its key, relative to the address, as the file its board's writer left, byte for
  byte, and is read whole. Nothing a reader needs is found by listing a folder.
- **A key** is `<owner>/<repository>/<path>`: the owner's login and the repository's name in lower case, then the
  data file's path in its repository, unchanged, ending in the file's own name, as in
  `spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/5-contract/plan.json`.
  - A `!` stands before a repository's name that begins with `.`, `_` or `-`, or whose part before its first dot is
    a name Windows reserves (`con`, `prn`, `aux`, `nul`, `com1` to `com9`, `lpt1` to `lpt9`; the forms with a
    superscript digit that Windows also reserves hold a character outside ASCII, which no segment holds):
    `.dashboards` gives `!.dashboards`, and `aux` gives `!aux`. It stands nowhere else.
  - Every segment holds only ASCII lower-case letters, digits, `.`, `_` and `-`, begins with none of `.`, `_` and
    `-`, does not end with `.`, and has no part before its first dot that Windows reserves.
  - A key has three segments or more, none empty, no `/` at either end, ends in `.json`, and is at most 160
    characters long.
  - The reasons: GitHub's Pages workflow leaves every name that begins with a dot out of a site's archive; Windows
    reserves those names and refuses a trailing dot; Windows, macOS, Linux and GitHub Pages read case differently;
    and `!` is in no GitHub name and stands unencoded in a URL path.
- **Readers never make or parse a key.** They resolve it against the index's address, and take a repository's own
  name from the index's fields. The writer of an index takes the owner and the repository from the checkout's GitHub
  remote and the path from the data file's place in the checkout; it leaves out, and names, a board whose key would
  break the rule or is another board's, and never renames a board by an escape.
- **A revision** is the lowercase hexadecimal SHA-256 of a data document's bytes, the same from every copy and every
  host. A reader reads again each document whose revision changed.
- **Where a board is on the machine** is an absolute `file:` URL, as Node's `url.pathToFileURL(…).href` and the JVM's
  `Path.toUri()` write it, read back through the runtime and never compared as a string. The contract's own documents
  carry those of a made-up machine.
- **The media type** is `application/json`, in UTF-8 with no byte order mark; a reader ignores a `charset` parameter.
  How soon a reader sees a new revision depends on the host's cache; the layout does not.

## The token sets

[`tokens/tokens.json`](tokens/tokens.json), a `board-tokens/1` document, holds the tones, each with its light and its
dark value as `#rrggbb` in lower case, the text roles and the states. Their names are promised by the major and
closed; the values follow the boards' colour coding and are not promised.

- **The tones**, 43 in all:
  - the twelve system slots, `system-1` to `system-12`;
  - `plain`, the theme's ink; `neutral`, for no outcome yet, counts and facts; and `strong-neutral`, for partly done;
  - the four statuses, `good`, `warning`, `serious` and `critical`, and `accent`, for what is being worked on;
  - the kinds of work, each with its two ends: `work-planning-a` and `-b`, `work-build-a` and `-b`,
    `work-checking-a` and `-b`, `work-landing-a` and `-b`, and `work-other-a` and `-b`;
  - the ramp of a dependency's locality: `locality-repository`, `locality-organization`,
    `locality-parent-organization` and `locality-external`;
  - the ramp of the test sets: `test-set-gating`, `test-set-component`, `test-set-integration`,
    `test-set-deterministic`, `test-set-e2e`, `test-set-nonfunctional` and `test-set-uat`;
  - the two surfaces, `background` and `surface`; the system slots were checked against `surface`.
- **The text roles**: `title`, `heading`, `body` (the default), `label`, `caption`, `figure` and `code`.
- **The states**: `planned`, not there yet and drawn dashed, and `live`, the default.
- **One set of neutrals.** The palette holds one value per tone and theme, the cool neutrals of the repository and
  organization work boards, so that a tone has one colour in a theme.
- **The ramps as values.** A ramp step, and `work-other-a`, is a share of the plain ink mixed into the surface. The
  document holds each as the colour that mix makes in each theme, so that a reader needs no mixing of its own: for a
  share of n %, each sRGB channel is `(plain × n + surface × (100 − n)) / 100` over the channels' whole values,
  rounded to the nearest whole, a half up. A step at 100 % is the ink.
- **What the tests hold**: each name once; the twelve slots at the values of the boards' colour coding, none in a
  status spectrum (a chromatic colour whose hue is outside 175° to 295°) and each at least 3:1 against its theme's
  `surface`; each ramp tone at its share; and the names equal to those `board-elements/1` uses, in the same order.

## The documents to test against

`fixtures/` holds, for each of the three schemas, three folders of hand-written documents, `valid/`, `invalid/` and
`newer/`, and beside each folder its record, `valid.json`, `invalid.json` or `newer.json`: a JSON array with one
entry per document of the folder.

| Group | Where | What it holds | A record's entry |
|---|---|---|---|
| valid | `fixtures/<schema name>/valid/` | documents the schema and every reader accept, each written as a writer of its major writes it | `{"file", "about"}` |
| invalid | `fixtures/<schema name>/invalid/` | documents every reader refuses, each otherwise valid, so that it breaks the one thing its record names | `{"file", "keyword", "at", "about"}` for a schema keyword, or `{"file", "rule", "at", "about"}` for a rule beyond the schema, `at` the place as a JSON Pointer; a rule's entry may also carry `newer`, the places of what the document holds that the major does not, where the schema refuses it and nowhere else |
| newer | `fixtures/<schema name>/newer/` | documents a later writer of the same major may write, which the schema refuses and every reader accepts | `{"file", "newer", "about"}`, `newer` the places of what is newer, as JSON Pointers |
| the fixture boards | `fixtures/boards/` and `fixtures/expected/` | the fixture boards under one address: their `index.json` and each board's data documents under their keys; and each board's expected `board-elements/1` document | none: the index names the documents |

- Every one of the vocabulary's 38 terms stands in at least one valid `board-elements/1` document, with every shared
  field, placement, action and board kind; and every field of every form of the three schemas stands in a valid
  document of its schema, the column placement's `kind` alone excepted, which a writer never writes. Each keyword a
  schema refuses a document by is refused by an invalid or a newer document, and each branch of each rule beyond a
  schema is broken by an invalid one. The invalid documents also show each kind of requirement a reader refuses: a
  missing key, a field of the wrong type, a number that is not whole, a time or an address of the wrong form, a list of
  Tabs or of Legends that holds another kind, and a key that holds white space outside ASCII; and a time that names no
  instant, a named value that is no string, and an element of a kind the reader does not know with no usable key. What
  they do not show one by one, the tests of the schemas hold against their lists: each form closed, each type one type,
  and each reference, requirement, bound, named value, pattern and default.
- [`fixtures.test.js`](../dashboards-js/test/gating/contract/fixtures.test.js) lists every file of each schema's
  folder, documents and records alike, with the SHA-256 of its bytes. A document or a record added, changed or taken
  out changes its line there in the same change; the test names a file the list lacks, a file that is missing, and the
  SHA-256 a changed file has.
- The kinds a newer document invents, and the kind an invalid document holds beside its break, are no term of the
  vocabulary, and are left out of the vocabulary check.
- The fixture boards' index, [`fixtures/boards/index.json`](fixtures/boards/index.json), names each fixture board's data
  documents, which stand under their keys beside it with their revisions. Each board has one expected `board-elements/1`
  document under `fixtures/expected/`, at the key of its first data document, the one that names the board, held as a
  valid document is.
- No name under `fixtures/` begins with a dot, and keys resolve under `fixtures/boards/` alone.
- The documents' owners, repositories, keys and `file:` URLs are made up.

## The vocabulary check

The kinds of `board-elements/1` are the terms of SpartanUI's vocabulary, its `docs/nomenclature/ui.md`: the bold first
cells of its tables' rows. On every machine, the gating set holds that every kind of the contract is a term of the
pinned copy, [`vocabulary/ui.md`](vocabulary/ui.md), that every term of the copy is a kind of the contract, and that the
copy's bytes have the SHA-256 that [`vocabulary/source.json`](vocabulary/source.json) records, so that the copy stays
verbatim. Where a SpartanUI checkout stands beside this repository's, the folder `SpartanUI` in this repository's parent
folder, or the folder the variable `SPARTAN_CHECKOUT_SPARTANUI` names, the integration set also holds every kind of the
contract to that checkout's `ui.md`. Where the variable names a folder that holds no `docs/nomenclature/ui.md`, that
case fails, naming the folder; where the variable names none and no checkout stands beside this one, as in continuous
integration, that case is skipped, its reason naming the place it looked.

A kind is added to the contract only after its term is in SpartanUI's vocabulary. To take a new term:

1. wait until the term has landed in SpartanUI;
2. copy SpartanUI's `docs/nomenclature/ui.md` to `vocabulary/ui.md` byte for byte, at the commit that holds the term;
3. write that commit and the copy's SHA-256 into `vocabulary/source.json`;
4. add the kind to `board-elements/1`, with a valid document that uses it, in the same change.

## Links

- The repository's design:
  [the layout](../docs/plans/1-contract-and-dashboards-js/architecture.md#5-the-repositorys-layout),
  [what the contract owns](../docs/plans/1-contract-and-dashboards-js/architecture.md#61-the-contract-contract) and
  [its stability](../docs/plans/1-contract-and-dashboards-js/architecture.md#9-extension-and-stability).
- The tests that hold the contract: [`dashboards-js/test/gating/contract/`](../dashboards-js/test/gating/contract/),
  with `schema.test.js`, `tokens.test.js`, `fixtures.test.js` and `vocabulary.test.js`, and
  [`dashboards-js/test/integration/contract/vocabulary.test.js`](../dashboards-js/test/integration/contract/vocabulary.test.js),
  run by `npm test` after `npm ci` in `dashboards-js/`.
