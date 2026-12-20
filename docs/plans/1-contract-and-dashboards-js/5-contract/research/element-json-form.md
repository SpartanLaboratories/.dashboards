# The JSON form of an element of `board-elements/1`

## Question

What JSON form does an element of `board-elements/1` take (its kind, key, text, children, tone, state, placement and
action), and how does the schema state the family of kinds, so that a reader that does not know a kind keeps the element
and draws the boards' one-line fallback in its place, a reader ignores a field it does not know, and a JavaScript reader
written by hand and a Kotlin reader built on kotlinx.serialization, on `jvm` and `wasmJs`, each read and write it in
their own idiom?

An answer must meet these requirements:

- A kind is one of the terms of SpartanUI's `docs/nomenclature/ui.md`, spelled as the term (one CamelCase word: `Box`,
  `ShareBar`, `DualStatePill`), and nothing else; a kind is added only once its term is in that file.
- Each element carries a key that stays the same while the element does, its text, its children, a tone (a token, never
  a colour), a state (planned or live), for a Group how it places its children (a column, a wrapping line, a grid, or a
  canvas at given positions), and at most one action from a closed list (select a key, show a Tab, open or close a
  Disclosure, set a Switch, open a board, open a link, open a file). What a Tab, a Disclosure or a Switch can show is all
  in the document. A time is carried as its UTC stamp and shown in the local zone.
- The marks stand on elements (a Ring; a Pulse, RingPulse, FillPulse or FullPulse) or between them (an Arrow, a
  Tracer); a Legend is a Group of entries. A reader that does not know a mark still draws the element under it.
- A document names its schema. A reader accepts its major, ignores a field it does not know, and draws a kind it does
  not know as "This part could not be drawn from the board's data; the rest of the board is unaffected.", keeping the
  rest of the tree.
- In Kotlin the types are one closed family of immutable values that compare by content, one type per term, and
  decoding returns a `Result`. In JavaScript they are plain immutable objects, one constructor per kind, typed in JSDoc
  as a union told apart by one property under TypeScript 7.1.2 (`checkJs`, `strict`, `exactOptionalPropertyTypes`), and
  checked by hand-written validation that returns a list of problems.
- A JSON Schema 2020-12 validator (Ajv 8 is the likely one) checks the schemas in the tests, and its errors point at the
  element and the rule it breaks.
- A JavaScript program writes the document; the JVM and a browser read it, again on each change of a board's data, for
  boards whose data already runs to 128 KB and 193 KB. The form is cheap to read and does not repeat itself.

## Bottom line

- **The kind is a property, named `kind`, written first in every object.** `{"kind": "Card", "key": …}`, never
  `{"Card": {…}}`. A keyed object makes an unknown kind look exactly like an unknown field, so a reader cannot tell
  "draw the fallback" from "ignore this"; it also has no direct support in kotlinx.serialization. `kind` is the word the
  design and the boards' data already use (`"kind": "issue"`), and in Kotlin it is one stable setting,
  `Json { classDiscriminator = "kind" }`, not the still-experimental `@JsonClassDiscriminator`. Writing `kind` first
  keeps kotlinx.serialization on its streaming path; otherwise it buffers each element as a `JsonElement` tree first.
- **One element shape, with marks as a property.** `kind`, `key`, then the optional `text` (or `time`), `tone`, `state`,
  `place` (a Group's placement, an object told apart by its own `kind`), `at`/`size` (a position on a canvas), `marks`,
  `action` and `children`. A field at its default is left out, never written as `null`. A Ring, a Pulse, a RingPulse,
  a FillPulse and a FullPulse are entries of the marked element's `marks`. An Arrow and a Tracer are entries of the
  `marks` of the element they start from, naming the `to` key they end at. A wrapping element would turn an unknown
  mark into a fallback line that replaces the element it marks. A Legend is an element whose children are its entries.
  An action is one object `{"kind": "select", "key": "row:3"}`, not one property per action, so "at most one" is
  structural.
- **The schema: one `oneOf` branch per kind, each a `$ref` to a definition that fixes the kind with `const`, with Ajv's
  `discriminator` keyword on the union and `unevaluatedProperties: false` inside each kind's definition.** With the
  `discriminator: true` option, Ajv validates only the branch the `kind` names and reports a kind it does not know as
  one `discriminator` error at that element. Without the keyword, Ajv tries every branch. The schema is closed: it states
  what a writer of this major may write. The reader rule (ignore an unknown field, mark or action, draw an unknown kind
  as the fallback line) lives in the contract's prose and in both readers. A separate group of fixtures that the schema
  refuses and both readers accept holds both readers to it.
- **Numbers on a canvas are whole numbers; a time is a whole-second UTC stamp, `YYYY-MM-DDTHH:MM:SSZ`.** A fraction
  prints differently in each runtime: JavaScript writes `1` where the JVM writes `1.0`, and kotlinx.serialization skips a
  test on Wasm because of "floating-point toString inconsistencies". The JSON text written back would then differ by
  runtime. `Date.prototype.toISOString` writes `.000Z` where Kotlin's `Instant.toString` writes none, so the stamp is
  checked by a `pattern`, not by `format`, which 2020-12 does not assert by default.
- **Kotlin:** `sealed interface Element` (one `@Serializable @SerialName("<Term>") data class` per element term), plus
  `sealed interface Mark`, `Action` and `Placement` in the same form. Reading takes one `Json` with
  `classDiscriminator = "kind"`, `ignoreUnknownKeys = true` and `explicitNulls = false`, and a
  `polymorphicDefaultDeserializer` per family that turns an unknown kind into an `UnknownElement` (kind, key, position),
  an unknown mark or action into a value the renderers ignore, and a missing `kind` into a failure. This works for a
  sealed family; a test at 1.13.0 in the common test set shows it. All of it is generated code and static lookup. On
  `wasmJs` the library's lookup of a serializer from a class is uncached and goes through experimental associated
  objects, so serializers are always passed explicitly (`Element.serializer()`) and `JsonContentPolymorphicSerializer`
  is not used. An unknown element is never written back. kotlinx.serialization 1.13.0 is the current release.
- **JavaScript:** one frozen-object constructor per kind that writes `kind` first and leaves defaults out (which
  `exactOptionalPropertyTypes` already requires), a JSDoc `@typedef` union of literal `kind` types that TypeScript
  narrows in a `switch`, and an exhaustive `never` check in the validator.

## Findings

### 1. The property that tells the kinds apart

- **A property inside the object is the established form for typed trees of elements.** Adaptive Cards (`"type":
  "TextBlock"`), ProseMirror (`{type, attrs, content, marks}`), Lexical (`{type, version}`) and Kubernetes (`kind`,
  CamelCase and singular) all carry the kind as a property of the object. Kubernetes' keyed form ("at most one of a set
  of fields", its volumes) is for a field that holds one of several options, not for an object's own kind. *Common
  practice*, read 2026-12-20 (sources in Load-bearing claims 9 to 13).
- **A keyed object (`{"Card": {…}}`) cannot carry the reader rule.** When a reader meets `{"Orbit2": {…}}` it cannot
  know whether `Orbit2` is a kind added under the same major (draw the fallback) or a field it does not know (ignore
  it). With a `kind` property the two rules apply to different things and never collide. The form also costs an extra
  level of nesting per element, and kotlinx.serialization's only built-in alternative to a discriminator property is the
  array form (`["Card", {…}]`), documented as "an option for legacy JSON format and should not be generally used". A
  keyed form in Kotlin therefore means a serializer written by hand. *Established* for the library (its own
  documentation, 1.13.0); the argument about the reader rule follows from the requirement itself.
- **The property's name.** kotlinx.serialization's default is `type`, and `type` is the most common name in the formats
  above. Kubernetes uses `kind`. In this repository the design speaks of an "element kind", the boards' data already
  writes `"kind": "issue"` for a board's kind (`4-repository-foundation/plan.json`), and `ui.md` uses "type word" for
  the last word of a compound name. `kind` is therefore the name that reads consistently. In Kotlin either name costs
  one setting: `Json { classDiscriminator = "kind" }` is stable, while `@JsonClassDiscriminator` is still annotated
  `@ExperimentalSerializationApi` "need to take a quick look at #2142 first" at 1.13.0 (claim 3). One setting serves all
  four families (elements, marks, actions, placements), since each uses `kind`. No class may declare a serialized
  property named `kind`, or the library throws (claim 4).
- **Order matters to the Kotlin reader.** kotlinx.serialization's streaming decoder reads polymorphic data in a single
  pass only when "the very next key of JSON structure" is the discriminator. Otherwise it falls back to reading the
  object "into a memory as JsonElement" and decoding from that tree, "with the price of additional memory pressure and
  CPU consumption" (claim 5). `JSON.stringify` writes properties in creation order (a run of Node 22.24.0 on this
  machine wrote `{"kind":"Card"}` with `kind` first when it was assigned first; integer-like keys go before all others,
  which no field name here is). So the JavaScript constructors create `kind` first. *Established* (library source).

### 2. How the schema states the family

- **The applicators.** In 2020-12, `additionalProperties` sees only the names "in the annotation results of either
  `properties` or `patternProperties`" of its own schema object, so it rejects every field that a shared definition
  brings in through `$ref` or `allOf`. `unevaluatedProperties` sees the annotations of every subschema that applied at
  that location, including `$ref`, `allOf`, the successful branch of `oneOf`, and the `then` that `if` chose (claim 6).
  Shared fields in one definition, kind-specific fields beside it and a closed object therefore need
  `unevaluatedProperties`. The alternative is to repeat every shared field in every kind and use `additionalProperties`.
  Adaptive Cards' schema (draft-06) combines `allOf` inheritance with `additionalProperties: false` per element
  (claim 13). *Established* (specification).
- **`oneOf` with `const` per branch, plus Ajv's `discriminator`.** Ajv 8.20.0 supports the OpenAPI `discriminator`
  keyword "to optimize validation and error reporting of tagged unions". With it, "only one subschema in `oneOf` will be
  used, determined by the value of discriminator property", and a kind outside the union is reported as `value of tag
  "kind" must be in oneOf` with `params: {error: "mapping", tag, tagValue}`. It needs the option `discriminator: true`;
  each branch must be inline or a bare `$ref` whose target has `properties/kind` as a `const` or `enum`; `kind` must be
  required; `mapping` is not supported (claim 7). The implementation merges the chosen branch's evaluated properties
  into the parent (`cxt.mergeEvaluated`), so `unevaluatedProperties` still works with it. 2020-12 treats a keyword it
  does not know as an annotation (claim 6), so the schema stays a valid 2020-12 schema for any other validator, which
  simply evaluates the plain `oneOf`. *Established* (Ajv's documentation and source at v8.20.0, 24 April 2026, the
  current `latest` on npm).
- **Plain `oneOf` without the keyword** makes a validator try all 31 element branches against each element, and an
  invalid element fails every branch. Ajv's own reason for adding `discriminator` is the error reporting of exactly this
  case. Ajv's documentation on `unevaluatedProperties` also shows a property that fails the branch it belongs to being
  reported as "unevaluated" (claim 7), which makes a union-level `unevaluatedProperties: false` misleading. It goes
  inside each kind's definition, where only that kind's branch decides what was evaluated. *One source* (Ajv's
  documentation); the number of errors was not measured on this machine.
- **`if`/`then` per kind** uses only standard keywords. Each element is tested against all 31 `if`s, and the error for a
  bad element is the inner error plus `must match "then" schema`. A kind outside the set needs a separate `enum` on
  `kind`. It is the fallback layout if the validator chosen is not Ajv. **One element schema with an `enum` of kinds and
  per-kind fields** is the same `if`/`then` layout written inside one object, and is harder to read with 31 kinds.
- **What the schema is for.** Readers do not run the schema: the Kotlin reader decodes, and the design keeps any
  generated code out. The schema states what a writer of this major may write. For that it is closed: closed kinds, closed
  fields, closed placements, actions, marks and tones. This matches the closed sets of design §9. The reader rule is a
  separate statement, about what a reader must accept. Adaptive Cards splits the two in the same way: a closed schema per
  version, and a renderer specification that says a renderer "MUST ignore any unknown element types it encounters and
  continue rendering the rest of the payload" and that a parser "MUST include additional properties on elements"
  (claim 12).

### 3. The reader rule, and where it lives

- **Adaptive Cards is the closest prior art.** Its element-level `fallback` ("Describes what to do when an unknown
  element is encountered or the requires of this or any children can't be met", version 1.2) is either a substitute
  element or `"drop"`, and an unknown type with no fallback "MUST BE DROPPED", with the change "reported as warnings to
  the host app". A card whose `version` is above what the renderer supports gets the card's `fallbackText` instead
  (claim 12). The boards' rule is fixed and simpler: no per-element substitute; the one fallback line takes the
  element's place. The contract therefore needs no `fallback` field, and every reader draws the same line. *Established*
  (Microsoft's renderer specification and schema).
- **Per-element versions are not worth carrying.** Lexical's documentation calls a per-node `version` field "no longer
  recommended" because "it does not compose with subclasses" and "explicit versioning is generally redundant if the
  serialization is properly parsed" (claim 11). The document-level schema name (`board-elements/1`) plus additive growth
  is enough. *One source's opinion* (Lexical's documentation).
- **The rule is stated once in prose and tested in both languages.** Since the schema refuses an unknown kind or field,
  the hand-written invalid fixtures fall into two groups. *Refused by every reader*: a missing `kind` or `key`, a wrong
  type, a time that is not a stamp. *Newer than this reader*: an unknown kind, field, mark, action, placement or tone. The
  schema refuses the second group and both readers accept it, drawing the fallback line where an unknown kind stood and
  ignoring the rest. Without the second group, the design's "both languages refuse the same invalid documents" would push
  the Kotlin reader into strictness that breaks the reader rule.

### 4. Numbers and times

- **Fractions print differently by runtime.** kotlinx.serialization writes a `Double` with the platform's
  `toString()` (`Composers.kt`, `print(v: Double) = writer.write(v.toString())`). It skips its own golden-output test on
  Wasm with the comment "KT-59118/WASM-floating-point-toString-inconsistencies". JavaScript prints `1.0` as `1` (checked
  on this machine with Node 22.24.0). Kubernetes' conventions say to "Avoid floating-point values as much as possible …
  Floating-point values cannot be reliably round-tripped … and have varying precision and representations across
  languages and architectures" (claims 8, 10). Whole numbers print alike in all three runtimes. *Established*
  (library source, a widely used API's conventions, and a local run).
- **Whole numbers, and one edge.** 2020-12's `integer` "matches any number with a zero fractional part", so the schema
  accepts `12.0`. kotlinx.serialization's integer lexer refuses the `.` ("Unexpected symbol '.' in numeric literal").
  JavaScript never writes `12.0` for an integer, so the edge only matters for a hand-written fixture. No valid fixture
  writes `12.0`. *Established* (specification and library source).
- **Times.** The boards keep "every time as a UTC ISO stamp (`2026-10-23T01:55:00Z`)" and show it in the local zone.
  `new Date(…).toISOString()` writes `2026-10-23T01:55:00.000Z` (local run). Kotlin's `Instant.toString` (stable since
  Kotlin 2.3) writes `1970-01-01T00:00:00Z` for a whole second and `…40.123Z` for a fraction (claim 14). A stamp is
  therefore whole seconds with no fraction, fixed in the schema by
  `"pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$"`. In 2020-12, "By default, "format" MUST NOT be
  validated" (claim 6), so `format: "date-time"` alone checks nothing. A time is its own field, `time`, on a Text
  element, in place of `text`, so that each renderer formats it.

### 5. kotlinx.serialization for this family, at 1.13.0

- **The release.** 1.13.0 (10 November 2026) is the newest on Maven Central and "is based on Kotlin 2.4.10". The
  serialization compiler plugin ships with each Kotlin release, so a Kotlin 2.5 build uses plugin 2.5.x with runtime
  1.13.0 (claim 1). 1.13.0 reverts 1.12.0's wrapping of every exception into a `JsonException`, so a `require` in a
  constructor surfaces as an `IllegalArgumentException`, not as a `SerializationException`. *Established* (changelog).
- **A default deserializer works for a sealed family.** `SealedClassSerializer.findPolymorphicSerializerOrNull` returns
  `serialName2Serializer[klassName] ?: super.findPolymorphicSerializerOrNull(decoder, klassName)`, and the super call
  asks the module, which falls back to `polyBase2DefaultDeserializerProvider` (claim 2). The library's common test
  `defaultSerializerWithEmptyBodyTest` decodes a sealed `Conf` with `polymorphicDefaultDeserializer(Conf::class) {
  Conf.Empty.serializer() }`, including `{"type": "default"}` and `{}`. So a missing discriminator also reaches the
  default, with a `null` class name. Common tests run on every target, `wasmJs` included. `polymorphicDefaultDeserializer`
  carries no experimental annotation. *Established* (source and tests at v1.13.0).
- **`ignoreUnknownKeys`** is stable, and so is the per-class `@JsonIgnoreUnknownKeys`. `coerceInputValues` turns an
  unknown enum member into the property's default, which suits an unknown tone or state, and `explicitNulls = false`
  reads a missing nullable field as `null` and writes no `null`s. `encodeDefaults` is `false` by default, so defaults are
  left out on writing (claim 4). *Established* (library documentation in source).
- **What differs on `wasmJs`.** The lookup of a serializer from a `KClass` uses `findAssociatedObject<SerializableWith>()`
  (`@OptIn(ExperimentalAssociatedObjects::class)`), and its "cache" calls the factory every time. Lookup for an interface
  that is not `@Serializable` fails there ("On Kotlin/Wasm explicitly declared serializer should be used for interfaces
  and enums without @Serializable annotation"), and the library skips `serializer<IMessage>()` on Wasm in its tests
  (claim 10). The sealed path uses the generated `class2Serializer` map and needs none of this.
  `JsonContentPolymorphicSerializer` serializes through `value::class.serializerOrNull()`, the uncached path, and always
  reads the whole object into a `JsonElement` first (claim 9). *Established* (source at v1.13.0); the speed difference
  was not measured.
- **Writing an unknown element back is not supported by the plugin path.** Polymorphic encoding writes the discriminator
  as the chosen serializer's `descriptor.serialName` before that serializer runs (`encodePolymorphically`), so a value
  that stands for "some kind I did not know" cannot write that kind back through it (claim 9). An actual serializer
  whose descriptor is itself polymorphic is refused ("Actual serializer for polymorphic cannot be polymorphic itself"),
  which rules out holding the raw `JsonObject` as the element. *Established* (source).

### 6. JavaScript and TypeScript

- "When every type in a union contains a common property with literal types, TypeScript considers that to be a
  *discriminated union*", and a `never` default gives "exhaustive checking in a `switch` statement" (claim 15). A JSDoc
  `@typedef {CardElement | TextElement | …} Element`, each with `kind: "Card"` and so on, narrows under `checkJs`.
  *Established*. The repository's `dashboards-js/tsconfig.json` sets `exactOptionalPropertyTypes`, so an optional field
  is absent or holds a value and never holds `undefined`. That is exactly the "a field at its default is left out" rule,
  checked by the compiler.

## How comparable projects do it

- **Adaptive Cards** (schema served at `adaptivecards.microsoft.com/schemas/adaptive-card.json`, draft-06; renderer
  specification on Microsoft Learn). `type` names the element (`"type": {"enum": ["TextBlock"]}`), the union is an
  `anyOf` of branches each `required: ["type"]` around an `allOf` `$ref`, each element closes itself with
  `additionalProperties: false`, and inheritance is `allOf` through `Extendable.Element` → `Extendable.ToggleableItem` →
  `Extendable.Item`. Actions are objects told apart by their own `type` (`selectAction: {"type": "Action.OpenUrl", …}`).
  `fallback` is an element or `"drop"`, `requires` names features with versions, the card carries one `version`.
- **ProseMirror** (`prosemirror-model` 1.25.4, `Node.toJSON` and `Mark.toJSON` in `src/node.ts` and `src/mark.ts`). A node
  is `{type, attrs?, content?, marks?}`, each optional member written only when non-empty. Marks are an array of
  `{type, attrs?}` on the node they mark, not wrapping nodes. `Mark.fromJSON` throws `There is no mark type … in this
  schema` for an unknown mark, which is the strict choice this contract does not take.
- **Lexical** (serialization documentation). `SerializedLexicalNode = {type: string; version: number}`, with `children`
  on element nodes; it has moved away from per-node versions.
- **Kubernetes** (`contributors/devel/sig-architecture/api-conventions.md`, commit `94c75ff`). `kind` (CamelCase,
  singular) with `apiVersion` on every object; enumerated values are CamelCase strings; floats avoided; integers bounded
  to what JavaScript holds exactly; unions as optional sibling fields with at most one set.
- **kotlinx.serialization itself** (1.13.0). Its documented pattern for an unknown subtype is
  `polymorphic(Project::class) { subclass(…); defaultDeserializer { BasicProject.serializer() } }`, with the advice that
  "This approach assumes that unknown subtypes follow a known structure" and "If unknown input varies in structure, use a
  custom serializer instead". A tree of elements fits the first case: an unknown element needs only its `kind`, `key` and
  `at`, which every element has.

## Pitfalls & regrets

- **A wrapping mark breaks the fallback.** If a Ring were `{"kind": "Ring", "children": [card]}`, a reader that does not
  know `Ring` would replace the Card under it with the fallback line. Marks as a property degrade to "the element without
  its mark".
- **Arrows and Tracers as elements of the tree** take a place in their parent's placement, and an older reader draws
  each as a fallback line among real content. As marks on their starting element they degrade to "no connector".
- **One strictness for both the schema and the reader** fails either way: a lenient schema stops catching a writer's
  mistakes, and a strict reader stops drawing newer documents. The two groups of invalid fixtures in Finding 3 keep both.
- **`kind` not first** quietly moves every Kotlin read onto the buffering path; nothing fails, it is only slower. A test
  that the JavaScript constructors put `kind` first (`Object.keys(x)[0] === "kind"`) costs one line.
- **Writing defaults on one side only.** If JavaScript writes `"state": "live"` and Kotlin (with `encodeDefaults =
  false`) leaves it out, "writes it back unchanged" fails textually. Both leave defaults out, and the round-trip test
  compares JSON values, not bytes. Key order and number formatting then do not matter.
- **`toISOString()` as the writer of a stamp** adds `.000`, which the pattern refuses. The JavaScript writer cuts the
  fraction (or refuses a stamp with milliseconds) before building a Text.
- **`@JsonClassDiscriminator`** is experimental; under explicit API mode and the API check, an experimental annotation on
  the public element types is a stability promise the library does not make. The global setting does the same job.
- **`JsonContentPolymorphicSerializer` or a reified `serializer<Element>()`** look convenient but go through the
  uncached, associated-object lookup on `wasmJs`. Pass `Element.serializer()` explicitly everywhere.
- **`runCatching` around decoding** also catches `Error`s. Decoding catches `SerializationException` and
  `IllegalArgumentException` (which a constructor's `require` throws, unwrapped since 1.13.0) and returns them as the
  `Result`'s failure.

## Recommendation for this repo

**The element.** Fields in this order; all but `kind` and `key` are optional, and a field at its default is left out:

```json
{"kind": "Card", "key": "row:3", "text": "The contract", "tone": "system-2", "state": "planned",
 "marks": [{"kind": "Ring", "tone": "warning"}, {"kind": "Arrow", "to": "verdict:3"}],
 "action": {"kind": "select", "key": "row:3"},
 "children": [{"kind": "Text", "key": "row:3/since", "time": "2026-10-23T01:55:00Z"}]}
```

- `kind`: a term of `ui.md`. `key`: a non-empty string, unique in the document and the same across rewrites while the
  element is the same element; a selection key (`owner/name#n`, `row:<id>`, `day:…`) is a separate value, named by a
  `select` action. `text`: a plain string (a Text element holds `time` instead). `tone`: a token of the contract's token
  sets, default the neutral one. `state`: `"planned"` or `"live"`, default `"live"`.
- `place`, on a Group only: `{"kind": "column"}` (the default), `{"kind": "wrap"}`, `{"kind": "grid", "columns": 4}`,
  `{"kind": "canvas", "width": 640, "height": 480}`. A child of a canvas Group carries `"at": {"x": 120, "y": 44}` and
  optionally `"size": {"width": 80, "height": 24}`, all whole numbers. A reader that does not know a placement uses a
  column.
- `marks`: Ring, Pulse, RingPulse, FillPulse and FullPulse each as `{"kind": …, "tone": …}`; Arrow as
  `{"kind": "Arrow", "to": "<key>"}` on the element it leads from; Tracer as `{"kind": "Tracer", "to": "<key>", "text":
  "12 min", "tone": …}` on the figure it starts at. A reader ignores a mark it does not know.
- A Legend is an element whose children are its entries, each a Group of a Box (the swatch, with its `tone`) or a Line,
  and a Text.
- `action`: one object, `select {key}`, `showTab {tab}`, `toggle {disclosure}`, `setSwitch {switch, on}`,
  `openBoard {board}`, `openLink {href}`, `openFile {path}`. Each value is a key or address in the document, so an
  action never needs the board's data. A reader treats an action it does not know as no action.
- Mixed text such as a sentence holding `code` is a Group placed as a wrapping line of Text and CodeLabel children, so
  that the CodeLabel stays an element of the vocabulary.

**The schema.** `$defs/element` = `{"type": "object", "required": ["kind", "key"], "discriminator": {"propertyName":
"kind"}, "oneOf": [{"$ref": "#/$defs/Box"}, …]}`; `$defs/common` holds the shared fields; each kind's definition is
`{"$ref": "#/$defs/common", "properties": {"kind": {"const": "Card"}, …its own…}, "required": [...],
"unevaluatedProperties": false}`; `children` is `{"type": "array", "items": {"$ref": "#/$defs/element"}}`; marks,
actions and placements are three more unions of the same form; whole numbers are `integer`, `minimum: 0`; a stamp is the
pattern above. The schema's `description` states the reader rule in one paragraph, and the contract's version rule
states it in full. Ajv is constructed with `discriminator: true`. Errors then name the element's `instancePath` and
either `discriminator` (a kind outside the set) or the broken rule inside that kind (`unevaluatedProperties` with
`params.unevaluatedProperty`, `required`, `type`, `pattern`).

**Kotlin (`dashboards-core`).**

```kotlin
@Serializable public sealed interface Element { public val key: String }
@Serializable @SerialName("Card")
public data class Card(override val key: String, val text: String? = null, val tone: Tone = Tone.Neutral,
                       val state: State = State.Live, val marks: List<Mark> = emptyList(),
                       val action: Action? = null, val children: List<Element> = emptyList()) : Element
// … one data class per element term; Mark, Action and Placement are sealed interfaces of the same form.

internal val ContractJson = Json {
    classDiscriminator = "kind"; ignoreUnknownKeys = true; explicitNulls = false; coerceInputValues = true
    serializersModule = SerializersModule {
        polymorphicDefaultDeserializer(Element::class) { kind -> kind?.let(::UnknownElementReader) }  // null kind: refused
        polymorphicDefaultDeserializer(Mark::class) { kind -> kind?.let { UnknownMark.serializer() } }
        polymorphicDefaultDeserializer(Action::class) { kind -> kind?.let { UnknownAction.serializer() } }
    }
}
```

`UnknownElement(kind, key, at)` is the one member of the family that is no term. Its serializer reads `key` and `at` and
skips the rest, and refuses to write: an unknown element is drawn, never written. Decoding returns a
`Result<…>`: a failure for a `SerializationException` or `IllegalArgumentException`, success otherwise. Every call
passes the serializer explicitly. The marks are a second sealed family (`Mark`, one type per mark term), not members of
`Element`: a Ring is never a child, and the types then say so.

**JavaScript (`dashboards-js`, unit 3).** One constructor per kind, `card({key, text, …})`, returning
`Object.freeze({kind: "Card", key, ...onlyTheFieldsGiven})`. A JSDoc union of the 31 element types and of the mark,
action and placement types, each with a literal `kind`. A validator that switches on `kind`, ends in a `never` check, and
returns problems that carry the path of the element and the rule, matching the schema's.

The keyed form and wrapping marks are rejected because they break the reader rule; `if`/`then` is the standard-keyword
second choice if the validator is not Ajv; fractions are rejected because three runtimes print them three ways.

## Load-bearing claims

1. **kotlinx.serialization 1.13.0 is current, built on Kotlin 2.4.10, and reverts the exception wrapping.** "1.13.0 /
   2026-11-10 … This release is based on Kotlin 2.4.10 and reverts a breaking change introduced in 1.12.0." "In 1.12.0,
   Json format start intercepting almost all exceptions thrown by serializers … it was decided to revert the change."
   README: "New versions of the serialization plugin are released in tandem with each new Kotlin compiler version."
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/CHANGELOG.md>,
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/README.md>; Maven Central `maven-metadata.xml` of
   `kotlinx-serialization-json`: `<latest>1.13.0</latest>`, last updated 2026-11-11. Read 2026-12-20.
2. **A sealed family consults the module's default deserializer.** `SealedClassSerializer.findPolymorphicSerializerOrNull`:
   "return serialName2Serializer[klassName] ?: super.findPolymorphicSerializerOrNull(decoder, klassName)"; the module:
   "// Default / return (polyBase2DefaultDeserializerProvider[baseClass] as? PolymorphicDeserializerProvider<T>)?.invoke(serializedClassName)";
   the common test: `polymorphicDefaultDeserializer(Conf::class) { Conf.Empty.serializer() }` with
   `assertEquals(Conf.Empty, jsonForConf.decodeFromString<Conf>("""{}""", mode))`.
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/core/commonMain/src/kotlinx/serialization/SealedSerializer.kt>,
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/core/commonMain/src/kotlinx/serialization/modules/SerializersModule.kt>,
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json-tests/commonTest/src/kotlinx/serialization/features/PolymorphismTest.kt>.
   v1.13.0 (commit `0cd830b`).
3. **`@JsonClassDiscriminator` is experimental; `@JsonIgnoreUnknownKeys` is not.** "@ExperimentalSerializationApi //
   need to take a quick look at #2142 first / public annotation class JsonClassDiscriminator(val discriminator: String)";
   "@SerialInfo / @Target(AnnotationTarget.CLASS) / public annotation class JsonIgnoreUnknownKeys".
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json/commonMain/src/kotlinx/serialization/json/JsonAnnotations.kt>. v1.13.0.
4. **The `Json` settings.** classDiscriminator: "Name of the class descriptor property for polymorphic serialization.
   `type` by default. Note that if your class has any serial names that are equal to [classDiscriminator] … an
   [IllegalArgumentException] will be thrown". coerceInputValues: "Property type is an enum type, but JSON value contains
   an unknown enum member. Coerced values are treated as missing; they are replaced either with a default property
   value if it exists". ignoreUnknownKeys: "Specifies whether encounters of unknown properties in the input JSON should
   be ignored instead of throwing [SerializationException]." useArrayPolymorphism: "This is an option for legacy JSON
   format and should not be generally used." encodeDefaults example: "// Prints {"name":"test-project"}" for a default
   left out. <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json/commonMain/src/kotlinx/serialization/json/Json.kt>. v1.13.0.
5. **The streaming fast path needs the discriminator first.** "1) Read the very next key of JSON structure 2) If it
   matches* the discriminator key, read the value … (*) -- if it doesn't match, fallback to dSVP method." and "dSVP
   reads the very next JSON tree into a memory as JsonElement and then runs TreeJsonDecoder over it in order to deal with
   an arbitrary order of keys, but with the price of additional memory pressure and CPU consumption."
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json/commonMain/src/kotlinx/serialization/json/internal/StreamingJsonDecoder.kt>. v1.13.0.
6. **JSON Schema 2020-12.** "Validation with "additionalProperties" applies only to the child values of instance names
   that do not appear in the annotation results of either "properties" or "patternProperties"." ""unevaluatedProperties"
   applies only to the child values of instance names that do not appear in the "properties", "patternProperties",
   "additionalProperties", or "unevaluatedProperties" annotation results that apply to the instance location being
   validated." "Unknown keywords SHOULD be treated as annotations, where the value of the keyword is the value of the
   annotation." Validation: "By default, "format" MUST NOT be validated"; ""integer" which matches any number with a
   zero fractional part". <https://json-schema.org/draft/2020-12/json-schema-core>,
   <https://json-schema.org/draft/2020-12/json-schema-validation>. Draft 2020-12, read 2026-12-20.
7. **Ajv's `discriminator` and `unevaluatedProperties`.** "discriminator - to optimize validation and error reporting of
   tagged unions"; "When using discriminator keyword only one subschema in `oneOf` will be used, determined by the value
   of discriminator property."; "To use `discriminator` keyword you have to use option `discriminator: true`"; "The
   subschemas should be either inlined or included as direct references (only `$ref` keyword without any extra keywords
   is allowed)."; "`mapping` in discriminator object is not supported."; error text "value of tag "${tagName}" must be in
   oneOf"; on unevaluatedProperties: "`{foo: 1, bar: 2, baz: "3"}` - not valid against the 2nd subschema, so `baz` is
   "unevaluated"." <https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/json-schema.md>,
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/lib/vocabularies/discriminator/index.ts>. v8.20.0 (24 April 2026,
   npm `latest`).
8. **Doubles are printed with the platform's `toString`, which differs on Wasm.** `open fun print(v: Double) =
   writer.write(v.toString())`; `if (isWasm()) return //https://youtrack.jetbrains.com/issue/KT-59118/WASM-floating-point-toString-inconsistencies`;
   the lexer's "Unexpected symbol '$ch' in numeric literal".
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json/commonMain/src/kotlinx/serialization/json/internal/Composers.kt>,
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json-tests/commonTest/src/kotlinx/serialization/json/BasicTypesSerializationTest.kt>,
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json/commonMain/src/kotlinx/serialization/json/internal/lexer/AbstractJsonLexer.kt>. v1.13.0.
9. **Polymorphic encoding writes the serializer's serial name; content-based serialization uses class lookup.**
   `ifPolymorphic(baseClassDiscriminator, actualSerializer.descriptor.serialName)` before `actualSerializer.serialize`;
   "Actual serializer for polymorphic cannot be polymorphic itself"; `JsonContentPolymorphicSerializer.serialize`:
   "encoder.serializersModule.getPolymorphic(baseClass, value) ?: value::class.serializerOrNull()", and `deserialize`
   starts with "val tree = input.decodeJsonElement()".
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json/commonMain/src/kotlinx/serialization/json/internal/Polymorphic.kt>,
   <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json/commonMain/src/kotlinx/serialization/json/JsonContentPolymorphicSerializer.kt>. v1.13.0.
10. **Class lookup on Wasm.** "On Kotlin/Wasm explicitly declared serializer should be used for interfaces and enums
    without @Serializable annotation"; `when (val assocObject = findAssociatedObject<SerializableWith>())` under
    `@OptIn(ExperimentalAssociatedObjects::class)`; the cache's `get` is `return factory(key)`; in the tests "if
    (isNative() || isWasm()) return / val msgSer = serializer<IMessage>()". Kubernetes: "Avoid floating-point values as
    much as possible, and never use them in spec. Floating-point values cannot be reliably round-tripped (encoded and
    re-decoded) without changing, and have varying precision and representations across languages and architectures."
    <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/core/wasmMain/src/kotlinx/serialization/internal/Platform.kt>,
    <https://github.com/Kotlin/kotlinx.serialization/blob/v1.13.0/formats/json-tests/commonTest/src/kotlinx/serialization/features/PolymorphicOnClassesTest.kt>,
    <https://github.com/kubernetes/community/blob/94c75ff569b6e1a796f9b52ac3375f127ce64a5d/contributors/devel/sig-architecture/api-conventions.md>.
11. **Lexical on per-node versions.** "The reason that version is no longer recommended is that it does not compose
    with subclasses." "In practice, explicit versioning is generally redundant if the serialization is properly parsed".
    <https://lexical.dev/docs/concepts/serialization>. Read 2026-12-20 (page date not given).
12. **Adaptive Cards' rules for unknown types and properties.** "A renderer MUST ignore any unknown element types it
    encounters and continue rendering the rest of the payload." "If unknown "types" are encountered they MUST BE DROPPED
    from the result" "Any alterations of the payload (like above) SHOULD be reported as warnings to the host app" "A
    parser MUST include additional properties on elements" "If a renderer encounters a `version` property in the
    `AdaptiveCard` that is higher than the supported version, it MUST return the `fallbackText` instead."; fallback:
    "Describes what to do when an unknown element is encountered or the requires of this or any children can't be met."
    (Version 1.2). <https://learn.microsoft.com/he-il/adaptive-cards/rendering-cards/implement-a-renderer> (English
    text), <https://learn.microsoft.com/adaptive-cards/schema-explorer/text-block>. Read 2026-12-20.
13. **Adaptive Cards' schema layout.** `"$schema": "https://json-schema.org/draft-06/schema#"`; TextBlock `"type":
    {"enum": ["TextBlock"]}`, `"additionalProperties": false`, `"allOf": [{"$ref": "#/definitions/Extendable.Element"}]`;
    the element union an `anyOf` of `required: ["type"]` branches. ProseMirror: `let obj: any = {type:
    this.type.name}` … `if (this.marks.length) obj.marks = this.marks.map(n => n.toJSON())`. Kubernetes: "**Kind** the
    name of a particular object schema"; "kinds are CamelCase and singular".
    <https://adaptivecards.microsoft.com/schemas/adaptive-card.json> (read 2026-12-20),
    <https://github.com/ProseMirror/prosemirror-model/blob/1.25.4/src/node.ts>, Kubernetes source as in claim 10.
14. **Kotlin's `Instant.toString`.** "Converts this instant to the ISO 8601 string representation, for example,
    `2023-01-02T23:40:57.120Z`." Sample: "println(unixEpochInstant.toString()) // 1970-01-01T00:00:00Z". Since Kotlin 2.3.
    <https://kotlinlang.org/api/core/kotlin-stdlib/kotlin.time/-instant/to-string.html>. Read 2026-12-20.
15. **TypeScript's discriminated unions.** "When every type in a union contains a common property with literal types,
    TypeScript considers that to be a *discriminated union*, and can narrow out the members of the union." "you can use
    narrowing and rely on `never` turning up to do exhaustive checking in a `switch` statement."
    <https://www.typescriptlang.org/docs/handbook/2/narrowing.html>. Read 2026-12-20 (the handbook is not pinned to
    7.1.2).

## Gaps

- **Nothing here was compiled or run in Kotlin, and Ajv was not run.** The Kotlin behaviour rests on reading
  kotlinx.serialization's source and tests at v1.13.0, and the Ajv behaviour on its documentation and source at v8.20.0.
  Not established by a run: that `UnknownElementReader` (a hand-written `KSerializer` returned per kind by the default
  provider) reads `key` and `at` and skips the rest on both the streaming and the tree path; that a refusing
  `serialize` in it fails the write cleanly; that a sealed family's default provider receives the kind name on
  `wasmJs` as the common test shows for `jvm`; the error count of a plain `oneOf` over 31 branches in Ajv. Unit 12's
  conformance tests and the contract's own Ajv run settle these.
- **The plugin's rule on a sealed subtype that is not `@Serializable`** was not found in documentation. The
  recommendation avoids depending on it: `UnknownElement` is `@Serializable(with = …)`, with a serial name that is no
  term (and so is refused by the schema's kind list).
- **Two sealed families, not one.** Design §6.3 and §9 say "one sealed family, one type per term". This form gives the 31
  element terms one sealed family and the seven mark terms (Ring, Pulse, RingPulse, FillPulse, FullPulse, Arrow, Tracer)
  another, plus one `UnknownElement` that is no term. Every type is still one term and the check against `ui.md` covers
  both lists. This needs the design's wording, or a call in the plan, to agree.
- **KT-59118's current state** (open or fixed in Kotlin 2.5) could not be read: YouTrack is not reachable from this
  machine. kotlinx.serialization 1.13.0 still skips the test on Wasm. The recommendation does not depend on the answer.
- **Measured cost.** No board was turned into elements, so the size of a large board's elements, and the read time on
  the JVM and in a browser, are not measured. The form keeps the size down (defaults left out, no per-element version,
  marks inline), but a key on every element, including every Text, is its main cost. A key only on the elements a view
  state, an action or a mark names would cut it, and is a call for the plan.
- **The tone tokens, the token for "neutral", and the selection keys' forms** are the token sets' and the boards' own
  rules. This file assumes a tone is one string token and that an element is marked by a selection when its `select`
  action names that selection key. If an element must be marked by a selection it does not itself choose, it needs a
  second field (for example `selects`).
- **Whether the schema forbids a field written at its default** (for example `"state": "live"`) is open. The schema can
  say it (`not: {const: "live"}`), at the cost of a harsher error; this file leaves it allowed and compares round trips by
  value.
- **The document's top level** (`schema`, the board's kind, its Tabs, the inspector's entries, the Legends, the footer)
  and how a document names its schema are outside this question; the dialect and validator question and the layout
  question answer them.
