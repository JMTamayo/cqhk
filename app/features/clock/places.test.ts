import { describe, expect, it } from "vitest";
import {
  expandSeries,
  labelLength,
  namePlaces,
  places,
  searchPlaces,
} from "./places";

const es = namePlaces("es");
const en = namePlaces("en");
const cities = (search: string, named = es) =>
  searchPlaces(named, search).map((place) => place.cityName);

describe("places", () => {
  it("lists each time zone once, and all of them exist", () => {
    const zones = places.map((place) => place.zone);
    expect(new Set(zones).size).toBe(zones.length);
    for (const timeZone of zones)
      expect(() => new Intl.DateTimeFormat("en", { timeZone })).not.toThrow();
  });

  it("shows a prefix that belongs to the place's own series", () => {
    for (const { series, prefix, zone } of places)
      expect(
        expandSeries(series).some((each) => prefix.startsWith(each)),
        zone,
      ).toBe(true);
  });

  it("gives no prefix to two countries", () => {
    const owner = new Map<string, string>();
    for (const { series, country } of places)
      for (const prefix of expandSeries(series)) {
        expect(owner.get(prefix) ?? country, prefix).toBe(country);
        owner.set(prefix, country);
      }
  });

  it("gives every place its own button label, short enough for a phone", () => {
    for (const named of [es, en]) {
      const labels = named.map((place) => place.label);
      expect(new Set(labels).size).toBe(labels.length);
      expect(labels.filter(({ length }) => length > labelLength)).toEqual([]);
    }
  });
});

describe("expandSeries", () => {
  it("runs over the character that differs", () => {
    expect(expandSeries("HJ-HK 5J K")).toEqual(["HJ", "HK", "5J", "K"]);
    expect(expandSeries("KH6-KH7 EA8-EB8")).toEqual([
      "KH6",
      "KH7",
      "EA8",
      "EB8",
    ]);
  });
});

describe("searchPlaces", () => {
  it("gives every place when nothing is typed", () => {
    expect(searchPlaces(es, "  ")).toHaveLength(places.length);
  });

  it("finds countries and cities without accents or capitals", () => {
    expect(cities("japon")).toEqual(["Tokio"]);
    expect(cities("BOGOTA")).toEqual(["Bogotá"]);
    expect(cities("germany", en)).toEqual(["Berlin"]);
    expect(cities("eeuu")).toContain("Nueva York");
  });

  it("puts the prefix before names that start the same", () => {
    expect(cities("ja")).toEqual(["Tokio", "Kingston"]);
    expect(cities("hk")[0]).toBe("Bogotá");
  });

  it.each([
    ["HK4ABC", ["Bogotá"]],
    ["5k3x", ["Bogotá"]],
    ["6Y5AB", ["Kingston"]],
    ["M0ABC", ["Londres"]],
    ["EA4XYZ", ["Madrid"]],
    ["EA8XYZ", ["Canarias"]],
    ["KP4AA", ["San Juan"]],
    ["KH6", ["Honolulú"]],
    ["HC8", ["Galápagos"]],
  ])("places the call sign %s", (sign, found) => {
    expect(cities(sign)).toEqual(found);
  });

  it("finds nothing for text that matches no place", () => {
    expect(cities("zzzz")).toEqual([]);
    expect(cities("Q1AB")).toEqual([]);
  });
});
