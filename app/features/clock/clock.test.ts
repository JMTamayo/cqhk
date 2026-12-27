import { describe, expect, it } from "vitest";
import {
  formatIsoDate,
  formatTime,
  formatUtcOffset,
  matchZone,
  offsetMinutes,
} from "./clock";
import { zones } from "./zones";

// 02:05 UTC on 1 January is still the evening of 31 December in Colombia.
const newYear = new Date("2027-01-01T02:05:09Z");

describe("formatIsoDate", () => {
  it("follows the time zone across midnight and the year", () => {
    expect(formatIsoDate(newYear, "UTC")).toBe("2027-01-01");
    expect(formatIsoDate(newYear, "America/Bogota")).toBe("2026-12-31");
  });
});

describe("formatTime", () => {
  it.each(["es", "en"] as const)("uses 24-hour time in %s", (locale) => {
    expect(formatTime(newYear, locale, "UTC")).toBe("02:05:09");
    expect(formatTime(newYear, locale, "America/Bogota")).toBe("21:05:09");
  });
});

describe("formatUtcOffset", () => {
  it.each([
    ["America/Bogota", "UTC−5"],
    ["Asia/Kolkata", "UTC+5:30"],
    ["Europe/London", "UTC+0"],
  ])("gives the difference of %s", (zone, offset) => {
    expect(formatUtcOffset(newYear, zone)).toBe(offset);
  });

  it("follows daylight saving time", () => {
    const july = new Date("2027-07-01T12:00:00Z");
    expect(formatUtcOffset(newYear, "Europe/Madrid")).toBe("UTC+1");
    expect(formatUtcOffset(july, "Europe/Madrid")).toBe("UTC+2");
  });
});

describe("offsetMinutes", () => {
  it.each([
    ["America/Bogota", -300],
    ["Asia/Kolkata", 330],
    ["UTC", 0],
  ])("counts the minutes of %s", (zone, minutes) => {
    expect(offsetMinutes(newYear, zone)).toBe(minutes);
  });
});

describe("matchZone", () => {
  const listed = ["America/Bogota", "Asia/Kolkata", "Mars/Base"];

  it("knows the older names some browsers give", () => {
    expect(matchZone(listed, "America/Bogota")).toBe("America/Bogota");
    expect(matchZone(listed, "Asia/Calcutta")).toBe("Asia/Kolkata");
  });

  it("finds none for a zone that is not listed", () => {
    expect(matchZone(listed, "Asia/Kathmandu")).toBeUndefined();
  });

  it("covers the zones left out of the search", () => {
    expect(matchZone(zones, "Asia/Katmandu")).toBe("Asia/Kathmandu");
    expect(matchZone(zones, "UTC")).toBeUndefined();
  });
});
