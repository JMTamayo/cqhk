import { describe, expect, it } from "vitest";
import { pickVoice } from "./voices";

const voice = (name: string, lang: string) =>
  ({ name, lang }) as SpeechSynthesisVoice;

const pick = (locale: "es" | "en", ...voices: SpeechSynthesisVoice[]) =>
  pickVoice(voices, locale)?.name;

describe("pickVoice", () => {
  const spain = voice("Mónica", "es-ES");
  const mexico = voice("Paulina", "es-MX");
  const argentina = voice("Isabela", "es-AR");
  const colombia = voice("Salome", "es-CO");

  it("prefers Colombia, then Latin America, then Spain", () => {
    expect(pick("es", spain, argentina, mexico, colombia)).toBe("Salome");
    expect(pick("es", spain, argentina, mexico)).toBe("Paulina");
    expect(pick("es", spain, argentina)).toBe("Isabela");
    expect(pick("es", spain)).toBe("Mónica");
  });

  it("accepts underscores in the language tag, as Android writes them", () => {
    expect(pick("es", spain, voice("Android", "es_CO"))).toBe("Android");
  });

  it("prefers the better voice within a region", () => {
    const natural = voice("Dalia Online (Natural)", "es-MX");
    expect(pick("es", mexico, natural)).toBe("Dalia Online (Natural)");
  });

  it("leaves old and novelty voices for last, whatever their region", () => {
    const eddy = voice("Eddy (Mexico)", "es-MX");
    expect(pick("es", eddy, spain)).toBe("Mónica");
    expect(pick("en", voice("Zarvox", "en-US"), voice("Daniel", "en-GB"))).toBe(
      "Daniel",
    );
    expect(pick("es", eddy)).toBe("Eddy (Mexico)");
  });

  it("never reads in another language", () => {
    expect(pick("es", voice("Samantha", "en-US"))).toBeUndefined();
    expect(pick("es")).toBeUndefined();
  });
});
