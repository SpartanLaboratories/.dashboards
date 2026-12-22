// The words of a refusal: the TypeError a constructor, or another function of the package, throws for an argument that
// breaks its form. Every refusal names the function first, then the field as a JavaScript path, as the argument is an
// object literal in the caller's own code, in the frame of Node's own refusals of an argument. Each builder returns the
// error and throws nothing, so that the caller throws it at its first refusal. Every function here is pure.

// The most characters of a rendering a refusal keeps: a longer one is cut to them and ends in "...". The bound is the
// package's own, not Node's.
const MOST = 128;

/**
 * Cuts a rendering at 128 characters.
 * @param {string} text
 * @returns {string}
 */
function cut(text) {
  return text.length > MOST ? `${text.slice(0, MOST)}...` : text;
}

/**
 * What a function received, as Node renders it in a refusal of an argument's type: undefined, null, type number (5),
 * type string ("x"), type boolean (true), type bigint (10n), type symbol (Symbol(x)), function f, an instance of Array,
 * cut at 128 characters. A string is quoted as JSON quotes it, so that one holding a quote or a control character reads
 * unambiguously; a function with no name is function (anonymous), and an object with no prototype is an object with no
 * prototype.
 * @param {unknown} value
 * @returns {string}
 */
export function describeReceived(value) {
  if (value === null) {
    return "null";
  }
  switch (typeof value) {
    case "undefined":
      return "undefined";
    case "string":
      return cut(`type string (${JSON.stringify(value)})`);
    case "number":
      // String(-0) is "0"; -0 is named as it is.
      return cut(`type number (${Object.is(value, -0) ? "-0" : String(value)})`);
    case "bigint":
      return cut(`type bigint (${String(value)}n)`);
    case "boolean":
      return `type boolean (${String(value)})`;
    case "symbol":
      return cut(`type symbol (${String(value)})`);
    case "function":
      return cut(`function ${value.name === "" ? "(anonymous)" : value.name}`);
    default: {
      const prototype = Object.getPrototypeOf(value);
      const name = prototype?.constructor?.name;
      return cut(typeof name === "string" && name !== "" ? `an instance of ${name}` : "an object with no prototype");
    }
  }
}

/**
 * A value that breaks a pattern, a bound or a set, as a refusal of its value renders it: a string quoted as JSON
 * quotes it, a number or a boolean as written, and anything else as describeReceived renders it, cut at 128
 * characters.
 * @param {unknown} value
 * @returns {string}
 */
function describeValue(value) {
  if (typeof value === "string") {
    return cut(JSON.stringify(value));
  }
  if (typeof value === "number" || typeof value === "boolean") {
    // String(-0) is "0"; -0 is named as it is.
    return cut(Object.is(value, -0) ? "-0" : String(value));
  }
  return describeReceived(value);
}

/**
 * The refusal of an argument that is no object: "Card: the argument must be of type object. Received null".
 * @param {string} constructorName  the function that refuses
 * @param {unknown} value  what it received
 * @returns {TypeError}
 */
export function argumentRefusal(constructorName, value) {
  return new TypeError(`${constructorName}: the argument must be of type object. Received ${describeReceived(value)}`);
}

/**
 * The refusal of a field that is missing or of the wrong type: 'Card: the "text" field must be of type string.
 * Received undefined'.
 * @param {string} constructorName  the function that refuses
 * @param {string} path  the field, as a JavaScript path such as parts[1].value
 * @param {string} type  the type the field takes: string, boolean, number, object, array or function
 * @param {unknown} value  what it received
 * @returns {TypeError}
 */
export function typeRefusal(constructorName, path, type, value) {
  return new TypeError(
    `${constructorName}: the ${JSON.stringify(path)} field must be of type ${type}. ` +
      `Received ${describeReceived(value)}`,
  );
}

/**
 * The refusal of a field that the form does not take: 'Card: the "tittle" field is not a field of Card'.
 * @param {string} constructorName  the function that refuses
 * @param {string} path  the field, as a JavaScript path
 * @param {string} [owner]  what the field is not a field of; the function's own name when left out
 * @returns {TypeError}
 */
export function notAFieldRefusal(constructorName, path, owner = constructorName) {
  return new TypeError(`${constructorName}: the ${JSON.stringify(path)} field is not a field of ${owner}`);
}

/**
 * The refusal of a key that is no key: 'Card: the "key" field must be a key (one character or more, none of them
 * white space). Received "a b"'.
 * @param {string} constructorName  the function that refuses
 * @param {string} path  the field, as a JavaScript path
 * @param {unknown} value  what it received
 * @returns {TypeError}
 */
export function keyRefusal(constructorName, path, value) {
  return valueRefusal(constructorName, path, "be a key (one character or more, none of them white space)", value);
}

/**
 * The refusal of a value outside its set, or that breaks a pattern, a bound or a list's length: 'Box: the "corners"
 * field must be one of "square", "rounded" or "round". Received "bevelled"'.
 * @param {string} constructorName  the function that refuses
 * @param {string} path  the field, as a JavaScript path
 * @param {string} requirement  what the field must do, after "must": "be one of ...", "hold 1 entry or more"
 * @param {unknown} value  what it received
 * @returns {TypeError}
 */
export function valueRefusal(constructorName, path, requirement, value) {
  return new TypeError(
    `${constructorName}: the ${JSON.stringify(path)} field must ${requirement}. Received ${describeValue(value)}`,
  );
}

/**
 * The refusal of a rule that stands within one element: 'Text: the argument must hold exactly one of "text" and
 * "time"'.
 * @param {string} constructorName  the function that refuses
 * @param {string} words  what the rule asks, after the function's name
 * @returns {TypeError}
 */
export function ruleRefusal(constructorName, words) {
  return new TypeError(`${constructorName}: ${words}`);
}
