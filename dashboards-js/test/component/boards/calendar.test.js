// Holds src/boards/calendar.js: days counted from 1970, stamps read and written, and days in words.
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
  parseDay,
  parseStamp,
  shortDayWords,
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
});
