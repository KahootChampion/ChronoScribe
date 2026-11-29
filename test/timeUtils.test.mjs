import { describe, test, expect } from "@jest/globals";
import { addHours, addMinutes, convertDateToTime } from "../timeUtils.mjs";

describe("addMinutes Tests", () => {
  test("Should add 30 minutes correctly", () => {
    const startDate = new Date(2026, 10, 28, 8, 0, 0, 0);
    const result = addMinutes(startDate, 30);
    const expectedDate = new Date(2026, 10, 28, 8, 30, 0, 0);

    expect(result).toStrictEqual(expectedDate);
  });

  test("Should roll over into the next hour and day", () => {
    const startDate = new Date(2026, 10, 28, 23, 45, 0, 0);
    const result = addMinutes(startDate, 30);
    const expectedDate = new Date(2026, 10, 29, 0, 15, 0, 0);

    expect(result).toStrictEqual(expectedDate);
  });

  test("Should throw an error when adding negative minutes", () => {
    const startDate = new Date(2026, 10, 28, 9, 15, 0, 0);

    expect(() => addMinutes(startDate, -30)).toThrow(
      "You can not add negative minutes",
    );
  });

  test("Should return an equal Date when adding 0 minutes without mutating input", () => {
    const startDate = new Date(2026, 10, 28, 10, 20, 15, 500);
    const snapshot = new Date(startDate.getTime());

    const result = addMinutes(startDate, 0);

    expect(result).toStrictEqual(snapshot);
    expect(result).not.toBe(startDate);
    expect(startDate).toStrictEqual(snapshot);
  });
});

describe("addHours Tests", () => {
  test("Should add 1 hour correctly", () => {
    const startDate = new Date(2026, 10, 28, 8, 0, 0, 0);
    const result = addHours(startDate, 1);
    const expectedDate = new Date(2026, 10, 28, 9, 0, 0, 0);

    expect(result).toStrictEqual(expectedDate);
  });

  test("Should roll over into the next day and month", () => {
    const startDate = new Date(2026, 10, 30, 22, 0, 0, 0);
    const result = addHours(startDate, 5);
    const expectedDate = new Date(2026, 11, 1, 3, 0, 0, 0);

    expect(result).toStrictEqual(expectedDate);
  });

  test("Should throw an error when adding negative hours", () => {
    const startDate = new Date(2026, 10, 28, 14, 0, 0, 0);

    expect(() => addHours(startDate, -2)).toThrow(
      "You can not add negative hours",
    );
  });

  test("Should support fractional hours", () => {
    const startDate = new Date(2026, 10, 28, 14, 0, 0, 0);

    expect(addHours(startDate, 1.5)).toStrictEqual(
      new Date(2026, 10, 28, 15, 30, 0, 0),
    );
  });

  test("Should return a new Date instance without mutating input", () => {
    const startDate = new Date(2026, 10, 28, 8, 0, 0, 0);
    const snapshot = new Date(startDate.getTime());

    const result = addHours(startDate, 3);

    expect(result).not.toBe(startDate);
    expect(startDate).toStrictEqual(snapshot);
  });
});

describe("convertDateToTime Tests", () => {
  test("Should convert 8:00 AM correctly", () => {
    const date = new Date(2026, 10, 28, 8, 0, 0, 0);
    expect(convertDateToTime(date)).toBe("8:00 AM");
  });

  test("Should pad single-digit minutes with a leading zero", () => {
    const date = new Date(2026, 10, 28, 9, 5, 0, 0);
    expect(convertDateToTime(date)).toBe("9:05 AM");
  });

  test("Should format midnight and noon as 12:00 AM and 12:00 PM", () => {
    const midnight = new Date(2026, 10, 28, 0, 0, 0, 0);
    const noon = new Date(2026, 10, 28, 12, 0, 0, 0);

    expect(convertDateToTime(midnight)).toBe("12:00 AM");
    expect(convertDateToTime(noon)).toBe("12:00 PM");
  });

  test("Should convert afternoon and evening 24-hour times to 12-hour PM format", () => {
    const afternoon = new Date(2026, 10, 28, 15, 45, 0, 0);
    const lateNight = new Date(2026, 10, 28, 23, 59, 0, 0);

    expect(convertDateToTime(afternoon)).toBe("3:45 PM");
    expect(convertDateToTime(lateNight)).toBe("11:59 PM");
  });
});
