import { describe, test, expect, jest } from "@jest/globals";

// Since we are using native ES Modules with a .mjs file and not common JS
// We need to use jest.unstable mock module here
jest.unstable_mockModule("../parser.mjs", () => ({
  parseHourEstimate: jest.fn(),
  parseTimeEntry: jest.fn(),
  parseHourEstimate: jest.fn(),
  parseMinuteEstimate: jest.fn(),
  parseUserInput: jest.fn(),
}));

const parser = await import("../parser.mjs");
const scheduler = await import("../scheduler.mjs");

describe("generateTimeEntries Tests", () => {
  test("Should parse multiple valid time entries", () => {
    const userInput = ["Refactor code - 2 hours", "Write tests - 30 minutes"];

    parser.parseHourEstimate.mockReturnValueOnce(["2 hours", "2"]);
    parser.parseHourEstimate.mockReturnValueOnce(null);

    parser.parseMinuteEstimate.mockReturnValueOnce(null);
    parser.parseMinuteEstimate.mockReturnValueOnce(["30 minutes", "30"]);

    parser.parseUserInput.mockReturnValueOnce([
      {
        description: "Refactor code - 2 hours",
        timeEstimate: "2 hours",
      },
      { description: "Write tests - 30 minutes", timeEstimate: "30 minutes" },
    ]);

    let calculatedDate = new Date();
    calculatedDate.setHours(8, 0, 0, 0);

    const result = scheduler.generateTimeEntries(userInput, calculatedDate);

    expect(result).toEqual([
      {
        description: "Refactor code - 2 hours",
        fromTime: "8:00 AM",
        toTime: "10:00 AM",
        timeEstimate: "2 hours",
      },
      {
        description: "Write tests - 30 minutes",
        fromTime: "10:00 AM",
        toTime: "10:30 AM",
        timeEstimate: "30 minutes",
      },
    ]);
  });

  test("Should throw error when no date is provided", () => {
    const userInput = ["Refactor code - 2 hours", "Write tests - 30 minutes"];
    const result = () => scheduler.generateTimeEntries(userInput);
    expect(result).toThrowError(
      new Error("the date must be provided to generate time entries"),
    );
  });

  test("Should throw error when an invalid date is provided", () => {
    const userInput = ["Refactor code - 2 hours", "Write tests - 30 minutes"];
    const result = () => scheduler.generateTimeEntries(userInput, 1234213412);
    expect(result).toThrowError(
      new Error("A valid date object must be provided"),
    );
  });
});
