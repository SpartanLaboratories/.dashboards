// The words a board writes a figure in: a count with its noun, the parts of a line, a span of time and a share. Every
// number is a whole number, rounded half up by whole-number arithmetic, and no locale takes part, so the same figure
// gives the same words wherever the code runs. Every function here is pure.

/**
 * A count with its noun.
 * @param {number} count
 * @param {string} one  the noun of one
 * @param {string} [many]  the noun of any other count; the noun of one and an s when left out
 * @returns {string}  such as 1 unit, 2 units
 */
export function counted(count, one, many = `${one}s`) {
  return `${count} ${count === 1 ? one : many}`;
}

/**
 * The parts of a line, joined by " · ".
 * @param {readonly (string | undefined)[]} parts  undefined and "" are left out
 * @returns {string}  "" where no part is left
 */
export function joined(parts) {
  return parts.filter((part) => part !== undefined && part !== "").join(" · ");
}

/**
 * A span of time in words, to the minute, and from a day on to the hour.
 * @param {number} seconds  whole seconds from 0
 * @returns {string}  such as under 1 min, 12 min, 3 h, 3 h 5 min, 1 day, 2 days 4 h
 */
export function spanWords(seconds) {
  // 30 seconds are half a minute, so a half is rounded up.
  const minutes = Math.floor((seconds + 30) / 60);
  if (minutes < 1) {
    return "under 1 min";
  }
  if (minutes < 60) {
    return `${minutes} min`;
  }
  // The minutes of a day.
  if (minutes < 1440) {
    const rest = minutes % 60;
    return `${Math.floor(minutes / 60)} h${rest === 0 ? "" : ` ${rest} min`}`;
  }
  const whole = Math.floor(minutes / 1440);
  // 30 minutes are half an hour, so a half is rounded up.
  const hours = Math.floor((minutes - 1440 * whole + 30) / 60);
  // Hours that round to 24 are a day more.
  const days = hours === 24 ? whole + 1 : whole;
  return `${counted(days, "day")}${hours === 0 || hours === 24 ? "" : ` ${hours} h`}`;
}

/**
 * A part's share of a total in whole percent, a half rounded up.
 * @param {number} part  a whole number from 0
 * @param {number} total  a whole number from 0
 * @returns {number}  0 for a total of 0
 */
export function percentOf(part, total) {
  // 100 * part / total with a half added, in whole numbers: both over 2 * total.
  return total === 0 ? 0 : Math.floor((200 * part + total) / (2 * total));
}
