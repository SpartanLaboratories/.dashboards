// Days and times by whole-number arithmetic, in UTC and in the calendar in use today carried back over every year, the
// years 0000 to 9999: a day as the count of days from 1970-01-01, a moment as the count of whole seconds from its first
// second, a week as the ISO week a day stands in. No time zone, no locale and no clock takes part, so a day and a
// moment read and are written the same wherever the code runs. Every function here is pure.

/** The first second a stamp can write, 0000-01-01T00:00:00Z, in seconds from 1970. */
export const MIN_SECOND = -62_167_219_200;
/** The last second a stamp can write, 9999-12-31T23:59:59Z, in seconds from 1970. */
export const MAX_SECOND = 253_402_300_799;
/** The seconds of a day. */
export const DAY_SECONDS = 86_400;

const MONTHS = Object.freeze(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);

// The calendar repeats every 400 years, 146,097 days, of which each year of 365 days, each fourth year's day more and
// each hundredth year's day less is counted apart. A year is counted from 1 March, so that a leap day is its last.
const ERA_YEARS = 400;
const ERA_DAYS = 146_097;
// The days from 0000-03-01 to 1970-01-01.
const EPOCH_DAYS = 719_468;

//region Days
/**
 * The number of a day: the days from 1970-01-01 to it.
 * @param {number} year
 * @param {number} month  1 to 12
 * @param {number} day  a day the month has
 * @returns {number}  below 0 for a day before 1970
 */
export function dayNumber(year, month, day) {
  const marchYear = month <= 2 ? year - 1 : year;
  const era = Math.floor(marchYear / ERA_YEARS);
  const yearOfEra = marchYear - era * ERA_YEARS;
  // The days before the month in a year that begins on 1 March: 31, 30, 31, 30 and 31 in turn, 153 to every five.
  const monthDays = Math.floor((153 * ((month + 9) % 12) + 2) / 5);
  const dayOfEra = yearOfEra * 365 + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100) + monthDays + day - 1;
  return era * ERA_DAYS + dayOfEra - EPOCH_DAYS;
}

/**
 * The day of a number of days from 1970-01-01.
 * @param {number} days
 * @returns {{ readonly year: number; readonly month: number; readonly day: number }}  frozen, the month 1 to 12
 */
export function dateOfDay(days) {
  const shifted = days + EPOCH_DAYS;
  const era = Math.floor(shifted / ERA_DAYS);
  const dayOfEra = shifted - era * ERA_DAYS;
  // The leap days before the day taken off: one each 1,460 days, none each 36,524, one each 146,096.
  const leapless =
    dayOfEra - Math.floor(dayOfEra / 1460) + Math.floor(dayOfEra / 36_524) - Math.floor(dayOfEra / 146_096);
  const yearOfEra = Math.floor(leapless / 365);
  const dayOfYear = dayOfEra - (365 * yearOfEra + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100));
  // The month counted from 0 for March, 153 days to every five; January and February are the next year's.
  const fromMarch = Math.floor((5 * dayOfYear + 2) / 153);
  const month = ((fromMarch + 2) % 12) + 1;
  const year = yearOfEra + era * ERA_YEARS + (month <= 2 ? 1 : 0);
  return Object.freeze({ year, month, day: dayOfYear - Math.floor((153 * fromMarch + 2) / 5) + 1 });
}

/**
 * The weekday of a day.
 * @param {number} days  the day's number
 * @returns {number}  0 for a Sunday to 6 for a Saturday
 */
export function weekdayOfDay(days) {
  // 1970-01-01 was a Thursday; the second remainder brings a day before it to 0 or more.
  return (((days + 4) % 7) + 7) % 7;
}

/**
 * The ISO 8601 week a day stands in: Monday to Sunday, numbered in the year its Thursday stands in.
 * @param {number} days  the day's number
 * @returns {Readonly<{ year: number, week: number, monday: number }>}  frozen: the year, the week, 1 to 53, and its
 *   Monday's number
 */
export function weekOfDay(days) {
  // A weekday counts from Sunday; with 6 added, its remainder by 7 counts from Monday. The Thursday stands 3 days after
  // the Monday, and the week's number is one more than the whole weeks from 1 January to that Thursday.
  const monday = days - ((weekdayOfDay(days) + 6) % 7);
  const thursday = monday + 3;
  const { year } = dateOfDay(thursday);
  return Object.freeze({ year, week: 1 + Math.floor((thursday - dayNumber(year, 1, 1)) / 7), monday });
}

/**
 * The day of a moment.
 * @param {number} seconds  whole seconds from 1970
 * @returns {number}  the number of its day in UTC
 */
export function dayOfSecond(seconds) {
  return Math.floor(seconds / DAY_SECONDS);
}
//endregion

//region Reading
// A day as written: four digits, two digits and two digits, with a hyphen between.
//language=RegExp
const DAY = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/u;
// The head of a stamp: a day, T or a space, and the hour and the minute.
//language=RegExp
const STAMP_HEAD = /^([0-9]{4}-[0-9]{2}-[0-9]{2})[T ]([0-9]{2}):([0-9]{2})$/u;
// The end of a stamp: Z, or a sign, an offset's hours and its minutes, with or without a colon between.
//language=RegExp
const STAMP_ZONE = /(?:Z|([+-])([0-9]{2}):?([0-9]{2}))$/u;
// The seconds of a stamp, from the character after its minute.
//language=RegExp
const STAMP_SECONDS = /^:([0-9]{2})$/u;
// A character that is no digit.
//language=RegExp
const NO_DIGIT = /[^0-9]/u;

/**
 * The day a string writes.
 * @param {string} text
 * @returns {number | undefined}  the day's number, or undefined for a string that is no YYYY-MM-DD, that has anything
 *   around it, or that names a day its month does not have
 */
export function parseDay(text) {
  const [, year, month, day] = DAY.exec(text) ?? [];
  const days = dayNumber(Number(year), Number(month), Number(day));
  // A day its month has not, and a month its year has not, are written otherwise from their number.
  return year !== undefined && formatDay(days) === text ? days : undefined;
}

/**
 * The day at the head of a string: its first ten characters, once the white space at its ends is taken off.
 * @param {string} text
 * @returns {number | undefined}  the day's number, or undefined where they are no day
 */
export function dayOfMoment(text) {
  return parseDay(text.trim().slice(0, 10));
}

/**
 * The moment a stamp names: a day, T or a space, hh:mm, seconds and their fraction where it has them, and Z or an
 * offset, with or without its colon.
 * @param {string} text
 * @returns {number | undefined}  whole seconds from 1970, the fraction cut, or undefined for a string of another form
 *   or one that names no instant of the years 0000 to 9999 in UTC
 */
export function parseStamp(text) {
  // The head, YYYY-MM-DDThh:mm, is 16 characters long.
  const [, date = "", hour = "", minute = ""] = STAMP_HEAD.exec(text.slice(0, 16)) ?? [];
  const day = parseDay(date);
  // The longest zone, +hh:mm, is 6 characters long.
  const zone = STAMP_ZONE.exec(text.slice(-6));
  if (day === undefined || zone === null) {
    return undefined;
  }
  // What stands between the minute and the zone: nothing, or :ss and, after a point, digits. The fraction is searched
  // for a character that is no digit, so that its length costs no stack.
  const middle = text.slice(16, text.length - zone[0].length);
  const point = middle.indexOf(".");
  const fraction = point === -1 ? "0" : middle.slice(point + 1);
  const second = middle === "" ? "00" : STAMP_SECONDS.exec(point === -1 ? middle : middle.slice(0, point))?.[1];
  const [, sign, zoneHours = "00", zoneMinutes = "00"] = zone;
  if (
    second === undefined ||
    fraction === "" ||
    NO_DIGIT.test(fraction) ||
    Number(hour) > 23 ||
    Number(minute) > 59 ||
    Number(second) > 59 ||
    Number(zoneHours) > 23 ||
    Number(zoneMinutes) > 59
  ) {
    return undefined;
  }
  const offset = (sign === "-" ? -1 : 1) * (Number(zoneHours) * 3600 + Number(zoneMinutes) * 60);
  const seconds = day * DAY_SECONDS + Number(hour) * 3600 + Number(minute) * 60 + Number(second) - offset;
  return seconds < MIN_SECOND || seconds > MAX_SECOND ? undefined : seconds;
}
//endregion

//region Writing
/**
 * A number in at least so many digits, zeros before it.
 * @param {number} value  a whole number from 0
 * @param {number} digits
 * @returns {string}
 */
function padded(value, digits) {
  return String(value).padStart(digits, "0");
}

/**
 * A moment as a whole-second stamp in UTC.
 * @param {number} seconds  whole seconds from 1970, MIN_SECOND to MAX_SECOND
 * @returns {string}  YYYY-MM-DDTHH:MM:SSZ
 */
export function formatStamp(seconds) {
  const days = dayOfSecond(seconds);
  const rest = seconds - days * DAY_SECONDS;
  const clock = [Math.floor(rest / 3600), Math.floor(rest / 60) % 60, rest % 60].map((part) => padded(part, 2));
  return `${formatDay(days)}T${clock.join(":")}Z`;
}

/**
 * A day as data writes it.
 * @param {number} days  the day's number, of a year 0000 to 9999
 * @returns {string}  YYYY-MM-DD
 */
export function formatDay(days) {
  const { year, month, day } = dateOfDay(days);
  return `${padded(year, 4)}-${padded(month, 2)}-${padded(day, 2)}`;
}

/**
 * A week as its ISO form writes it.
 * @param {Readonly<{ year: number, week: number }>} args  the week, which gives year and week
 * @returns {string}  such as 2026-W53: the year in four digits, "-" before them for a year below 0, and the week in two
 */
export function formatWeek({ year, week }) {
  return `${year < 0 ? "-" : ""}${padded(Math.abs(year), 4)}-W${padded(week, 2)}`;
}

/**
 * A day in words, with its year.
 * @param {number} days  the day's number
 * @returns {string}  such as 22 Oct 2026
 */
export function dayWords(days) {
  return `${shortDayWords(days)} ${dateOfDay(days).year}`;
}

/**
 * A day in words, without its year.
 * @param {number} days  the day's number
 * @returns {string}  such as 22 Oct
 */
export function shortDayWords(days) {
  const { month, day } = dateOfDay(days);
  return `${day} ${MONTHS[month - 1]}`;
}
//endregion
