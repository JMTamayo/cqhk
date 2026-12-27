import { describe, expect, it } from "vitest";
import {
  onAirPhrase,
  phoneticAlphabet,
  phoneticNumbers,
  spellText,
} from "./alphabet";

const phrase = (text: string, locale: "es" | "en" = "es") =>
  onAirPhrase(spellText(text, locale));

describe("the alphabet", () => {
  it("has every letter and digit once, in order", () => {
    expect(phoneticAlphabet.map(({ letter }) => letter).join("")).toBe(
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    );
    expect(phoneticNumbers.map(({ digit }) => digit).join("")).toBe(
      "0123456789",
    );
  });

  it("gives each letter a word that starts with it", () => {
    for (const { letter, word } of phoneticAlphabet) {
      expect(word[0]).toBe(letter);
    }
  });
});

describe("spellText", () => {
  it("says digits in the page language", () => {
    expect(phrase("HK4ABC", "es")).toBe("Hotel Kilo Cuatro Alfa Bravo Charlie");
    expect(phrase("HK4ABC", "en")).toBe("Hotel Kilo Four Alfa Bravo Charlie");
  });

  it("ignores case and accents", () => {
    expect(phrase("medellín")).toBe(phrase("MEDELLIN"));
    expect(phrase("ü")).toBe("Uniform");
  });

  it("reports Ñ as unknown, typed whole or as N plus a tilde", () => {
    const unknown = [{ kind: "unknown", char: "Ñ" }];
    expect(spellText("ñ", "es")).toEqual(unknown);
    expect(spellText("n\u0303", "es")).toEqual(unknown);
  });

  it("says the stroke of portable call signs", () => {
    expect(phrase("HK3/P", "es")).toBe("Hotel Kilo Tres Barra Papa");
    expect(phrase("HK3/P", "en")).toBe("Hotel Kilo Three Stroke Papa");
  });

  it("turns runs of spaces into one break and trims the ends", () => {
    expect(spellText("  a   b  ", "es").map(({ kind }) => kind)).toEqual([
      "letter",
      "space",
      "letter",
    ]);
  });

  it("skips what cannot be said on the air", () => {
    expect(spellText("¡!-.", "es")).toEqual([]);
  });
});

describe("onAirPhrase", () => {
  it("separates words", () => {
    expect(phrase("ab c")).toBe("Alfa Bravo / Charlie");
  });

  it("leaves no stray separators around unknown characters", () => {
    expect(phrase("ñ a ñ b ñ")).toBe("Alfa / Bravo");
  });

  it("is empty for an empty text", () => {
    expect(phrase("")).toBe("");
  });
});
