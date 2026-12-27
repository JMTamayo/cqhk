import { describe, expect, it } from "vitest";
import { levelsAt, noiseClip, sampleRate, vocode } from "./dsp";

const rms = (samples: Float32Array) =>
  Math.sqrt(samples.reduce((sum, v) => sum + v * v, 0) / samples.length);

/** A buzz with a few harmonics, close to a vowel. */
const vowel = Float32Array.from({ length: sampleRate }, (_, i) => {
  const at = (hertz: number) =>
    Math.sin((2 * Math.PI * hertz * i) / sampleRate);
  return 0.2 * at(150) + 0.15 * at(600) + 0.08 * at(1200) + 0.04 * at(2400);
});

describe("vocode", () => {
  it("changes the sound but keeps its loudness", () => {
    const digital = vocode(vowel);
    expect(digital).toHaveLength(vowel.length);
    expect(rms(digital) / rms(vowel)).toBeGreaterThan(0.8);
    expect(rms(digital) / rms(vowel)).toBeLessThan(1.25);
    expect(rms(digital.map((v, i) => v - vowel[i]))).toBeGreaterThan(0.01);
  });

  it("leaves silence silent", () => {
    expect(rms(vocode(new Float32Array(1000)))).toBe(0);
  });
});

describe("noiseClip", () => {
  it.each(["am", "fm"] as const)("%s has a safe, even loudness", (mode) => {
    const clip = noiseClip(mode, 1);
    expect(rms(clip)).toBeCloseTo(0.16, 1);
    expect(Math.max(...clip.map(Math.abs))).toBeLessThan(0.81);
  });
});

describe("levelsAt", () => {
  it("trades the melody for noise in AM and FM as distance grows", () => {
    for (const mode of ["am", "fm"] as const) {
      const near = levelsAt(mode, 0);
      const far = levelsAt(mode, 100);
      expect(near.noise).toBeLessThan(0.05);
      expect(far.noise).toBeGreaterThan(near.noise);
      expect(far.melody).toBeLessThan(near.melody);
    }
  });

  it("never adds noise to digital", () => {
    expect(levelsAt("digital", 100).noise).toBe(0);
  });
});
