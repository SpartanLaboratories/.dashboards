// Holds src/boards/calendar.js: days counted from 1970, stamps read and written, days in words, and ISO weeks.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MAX_SECOND,
  MIN_SECOND,
  dateOfDay,
  dayNumber,
  dayOfMoment,
  dayWords,
  formatDay,
  formatStamp,
  formatWeek,
  parseDay,
  parseStamp,
  shortDayWords,
  weekOfDay,
  weekdayOfDay,
} from "../../../src/boards/calendar.js";

/**
 * The stamp a string is read as, or undefined.
 * @param {string} text
 * @returns {string | undefined}
 */
function stampOf(text) {
  const seconds = parseStamp(text);
  return seconds === undefined ? undefined : formatStamp(seconds);
}

describe("src/boards/calendar.js", () => {
  it("numbers days from 1970", () => {
    /** @type {readonly (readonly [number, number, number, number])[]} */
    const days = [
      [1969, 12, 31, -1],
      [1970, 1, 1, 0],
      [2000, 3, 1, 11017],
      [2024, 2, 29, 19782],
      [2026, 10, 22, 20748],
      [9999, 12, 31, 2932896],
    ];
    for (const [year, month, day, number] of days) {
      assert.equal(dayNumber(year, month, day), number);
      assert.deepEqual(dateOfDay(number), { year, month, day });
    }
  });

  it("knows a month's and a leap year's last day", () => {
    for (const text of ["2026-04-30", "2024-02-29", "2000-02-29"]) {
      assert.equal(formatDay(parseDay(text) ?? NaN), text);
    }
    for (const text of ["2026-04-31", "2026-02-29", "1900-02-29", "2026-13-01", "2026-00-10", "2026-01-00"]) {
      assert.equal(parseDay(text), undefined, text);
    }
  });

  it("takes the years 0000 and 9999", () => {
    assert.equal(parseStamp("0000-01-01T00:00:00Z"), MIN_SECOND);
    assert.equal(parseStamp("9999-12-31T23:59:59Z"), MAX_SECOND);
    assert.equal(formatStamp(MIN_SECOND), "0000-01-01T00:00:00Z");
    assert.equal(formatStamp(MAX_SECOND), "9999-12-31T23:59:59Z");
  });

  it("refuses a moment outside them", () => {
    assert.equal(parseStamp("0000-01-01T00:00:00+01:00"), undefined);
    assert.equal(parseStamp("9999-12-31T23:59:59-00:01"), undefined);
  });

  it("reads a zone and cuts a fraction", () => {
    assert.equal(stampOf("2026-10-22T01:30:00.999+02:00"), "2026-10-21T23:30:00Z");
    assert.equal(stampOf("2026-10-21T20:30:00.5-0300"), "2026-10-21T23:30:00Z");
  });

  it("reads each form of a stamp", () => {
    for (const text of ["2026-10-22 01:30+0200", "2026-10-22T01:30:00+02:00", "2026-10-21T23:30Z"]) {
      assert.equal(stampOf(text), "2026-10-21T23:30:00Z", text);
    }
  });

  it("refuses what is no stamp", () => {
    const refused = [
      "2026-10-22T24:00:00Z",
      "2026-10-22T10:60:00Z",
      "2026-10-22T10:00:60Z",
      "2026-10-22T10:00:00",
      "2026-10-22T10:00:00+24:00",
      "2026-10-22T10:00:00+02:60",
      "2026-10-22T10:00:00Z ",
      " 2026-10-22T10:00:00Z",
      "2026-10-22T10:00:00.Z",
      "2026-10-22T10:00:00.5xZ",
      "2026-10-22T10:00:0Z",
      "2026-02-30T10:00:00Z",
      "2026-10-22",
      "",
    ];
    for (const text of refused) {
      assert.equal(parseStamp(text), undefined, text);
    }
  });

  it("reads a day at the head of a string", () => {
    assert.equal(dayOfMoment(" 2026-10-22 and more "), 20748);
    assert.equal(dayOfMoment("22-10-2026"), undefined);
    assert.equal(parseDay(" 2026-10-22"), undefined);
  });

  it("names weekdays", () => {
    assert.equal(weekdayOfDay(dayNumber(1969, 12, 28)), 0);
    assert.equal(weekdayOfDay(0), 4);
    assert.equal(weekdayOfDay(20748), 4);
  });

  it("writes a day in words", () => {
    const days = dayNumber(2026, 10, 5);
    assert.equal(dayWords(days), "5 Oct 2026");
    assert.equal(shortDayWords(days), "5 Oct");
    assert.equal(dayWords(dayNumber(0, 1, 9)), "9 Jan 0");
  });

  it("numbers a week by its Thursday's year", () => {
    const last = { year: 2026, week: 53, monday: dayNumber(2026, 12, 28) };
    assert.deepEqual(weekOfDay(dayNumber(2026, 12, 28)), last);
    assert.deepEqual(weekOfDay(dayNumber(2027, 1, 3)), last);
    assert.deepEqual(weekOfDay(dayNumber(2027, 1, 4)), { year: 2027, week: 1, monday: dayNumber(2027, 1, 4) });
    assert.ok(Object.isFrozen(weekOfDay(0)));
  });

  it("reads a week across a year's end and across 1970", () => {
    /** @param {number} year @param {number} month @param {number} day */
    const written = (year, month, day) => formatWeek(weekOfDay(dayNumber(year, month, day)));
    assert.equal(written(2020, 12, 31), "2020-W53");
    assert.equal(written(2021, 1, 3), "2020-W53");
    assert.equal(written(2024, 12, 30), "2025-W01");
    assert.equal(written(1970, 1, 1), "1970-W01");
    // The Monday of the week of 1 Jan 1970, a Thursday, stands three days before it.
    assert.equal(weekOfDay(0).monday, -3);
  });

  it("takes the first and the last day a stamp writes", () => {
    assert.equal(formatWeek(weekOfDay(dayNumber(9999, 12, 31))), "9999-W52");
    const first = weekOfDay(dayNumber(0, 1, 1));
    // 1 Jan of the year 0 is a Saturday, so its week is the last of the year before, week 52 of the year -1.
    assert.deepEqual([first.year, first.week], [-1, 52]);
    assert.equal(formatWeek(first), "-0001-W52");
  });

  it("moves to a new week on each Monday alone", () => {
    // 2026 has 53 weeks, since it begins on a Thursday; 2027 has 52.
    for (const [year, weeks] of /** @type {const} */ ([[2026, 53], [2027, 52]])) {
      /** @type {Map<string, number>} */
      const days = new Map();
      for (let day = dayNumber(year, 1, 1); day < dayNumber(year + 1, 1, 1); day += 1) {
        const week = weekOfDay(day);
        const moved = formatWeek(week) !== formatWeek(weekOfDay(day - 1));
        assert.equal(moved, weekdayOfDay(day) === 1, formatDay(day));
        assert.ok(week.monday <= day && day < week.monday + 7, formatDay(day));
        if (week.year === year) {
          days.set(formatWeek(week), (days.get(formatWeek(week)) ?? 0) + 1);
        }
      }
      assert.equal(days.size, weeks);
      // The first and the last week of a year can stand partly in the year beside it.
      assert.ok([...days.values()].slice(1, -1).every((count) => count === 7), String(year));
    }
  });
});
