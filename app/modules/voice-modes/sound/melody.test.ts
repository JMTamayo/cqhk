import { describe, expect, it } from "vitest";
import { sampleRate } from "./dsp";
import { melodyClip } from "./melody";

describe("melodyClip", () => {
  const clip = melodyClip();

  it("lasts six seconds and never clips", () => {
    expect(clip).toHaveLength(6 * sampleRate);
    expect(Math.max(...clip.map(Math.abs))).toBeLessThan(0.9);
  });

  it("starts and ends in silence, so the loop has no click", () => {
    expect(Math.abs(clip[0])).toBeLessThan(0.001);
    expect(Math.abs(clip[clip.length - 1])).toBeLessThan(0.001);
  });
});
