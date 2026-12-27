import { describe, expect, it } from "vitest";
import { dayFraction, formatIsoDate, formatTime } from "./clock";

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

describe("dayFraction", () => {
  it.each([
    ["00:00:00", 0],
    ["12:00:00", 0.5],
    ["18:00:00", 0.75],
  ])("places %s on the dial", (time, at) => {
    expect(dayFraction(time)).toBe(at);
  });
});
