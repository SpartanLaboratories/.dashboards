// Holds src/boards/calendar.js over every day of 400 years, the whole cycle of the calendar: each day's number is one
// more than the day's before it, leads back to its date, and has the date and the weekday the language gives it; and
// that a day gives the same week each time.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dateOfDay, dayNumber, formatWeek, weekOfDay, weekdayOfDay } from "../../../src/boards/calendar.js";

describe("src/boards/calendar.js", () => {
  it("numbers every day of the 400 years from 1800-01-01, each one after the last, as the language dates it", () => {
    const first = dayNumber(1800, 1, 1);
    const end = dayNumber(2200, 1, 1);
    // The days of one 400-year cycle.
    assert.equal(end - first, 146_097);
    for (let days = first; days < end; days += 1) {
      const { year, month, day } = dateOfDay(days);
      // Milliseconds in a day.
      const date = new Date(days * 86_400_000);
      const told = [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate(), date.getUTCDay()];
      const found = [year, month, day, weekdayOfDay(days)];
      if (dayNumber(year, month, day) !== days || found.join() !== told.join()) {
        assert.fail(`day ${days} is ${told.join()}, and it reads ${found.join()}`);
      }
    }
  });

  it("gives the same week for the same day, and the same words for the same week, with others between", () => {
    const day = dayNumber(2027, 1, 3);
    const week = Object.freeze({ year: 2026, week: 53, monday: dayNumber(2026, 12, 28) });
    const first = weekOfDay(day);
    assert.deepStrictEqual(first, week);
    assert.deepStrictEqual(weekOfDay(day + 1), { year: 2027, week: 1, monday: day + 1 });
    assert.deepStrictEqual(weekOfDay(day), first);
    assert.equal(formatWeek(week), "2026-W53");
    assert.equal(formatWeek({ year: 2027, week: 1 }), "2027-W01");
    assert.equal(formatWeek(week), "2026-W53");
  });
});
