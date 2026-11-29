import { describe, test, expect } from "@jest/globals";
import { generateHtml } from "../formatter.mjs";

describe("generateHtml Tests", () => {
  test("Should generate html for valid time entries", () => {
    const timeEntries = [
      {
        description: "Review sprint backlog and plan tasks",
        timeEstimate: "1 hour",
        fromTime: "7:00 pm",
        toTime: "8:00 pm",
      },
      {
        description: "Draft API documentation",
        timeEstimate: "2 hours",
        fromTime: "8:00 pm",
        toTime: "10:00 pm",
      },
    ];
    const generatedHtml = generateHtml(timeEntries);
    expect(generatedHtml).toBe(
      "<ul><li>Review sprint backlog and plan tasks - <h1>1 hour</h1></li><ul><li>(7:00 pm - 8:00 pm)</li></ul><li>Draft API documentation - <h1>2 hours</h1></li><ul><li>(8:00 pm - 10:00 pm)</li></ul></ul>",
    );
  });

  test("Should return an empty unordered list when an empty list is passed as an argument", () => {
    const generatedHtml = generateHtml([]);
    expect(generatedHtml).toBe("<ul></ul>");
  });

  test("Should handle mixed hour and minute entries and decimal durations", () => {
    const timeEntries = [
      {
        description: "Daily standup",
        timeEstimate: "30 mins",
        fromTime: "9:30 am",
        toTime: "10:00 am",
      },
      {
        description: "Feature implementation",
        timeEstimate: "1.5 hours",
        fromTime: "10:00 am",
        toTime: "11:30 am",
      },
    ];

    expect(generateHtml(timeEntries)).toBe(
      "<ul><li>Daily standup - <h1>30 mins</h1></li><ul><li>(9:30 am - 10:00 am)</li></ul><li>Feature implementation - <h1>1.5 hours</h1></li><ul><li>(10:00 am - 11:30 am)</li></ul></ul>",
    );
  });
});
