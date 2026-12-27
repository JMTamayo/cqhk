import { describe, expect, it } from "vitest";
import {
  bitErrorRate,
  dcsBits,
  dcsCodes,
  type Mode,
  reception,
  type Wave,
  wavePhase,
} from "./signal";

const wave = (mode: Mode): Wave => ({
  mode,
  newest: 6000,
  phase: 40,
  rate: 0.01,
  volume: 0.9,
});

/** How fast the wave turns at each point, behind the newest one. */
const rates = (mode: Mode) =>
  Array.from(
    { length: 1200 },
    (_, u) => wavePhase(wave(mode), u) - wavePhase(wave(mode), u + 1),
  );

const spread = (values: number[]) => Math.max(...values) - Math.min(...values);

describe("wavePhase", () => {
  it("keeps the spacing in AM", () => {
    expect(spread(rates("am"))).toBeCloseTo(0);
  });

  it("changes the spacing with the voice in FM, always forward", () => {
    expect(spread(rates("fm"))).toBeGreaterThan(0.1);
    expect(Math.min(...rates("fm"))).toBeGreaterThan(0);
  });

  it("uses four spacings in digital", () => {
    const steps = rates("digital").map((rate) => rate.toFixed(4));
    const counts = new Map<string, number>();
    for (const step of steps) counts.set(step, (counts.get(step) ?? 0) + 1);
    // Points that straddle two symbols fall between them: ignore those.
    expect([...counts.values()].filter((n) => n > 20)).toHaveLength(4);
  });
});

describe("bitErrorRate", () => {
  it("is zero without noise and grows with it", () => {
    expect(bitErrorRate(0)).toBe(0);
    expect(bitErrorRate(0.3)).toBeGreaterThan(0);
    expect(bitErrorRate(1)).toBeGreaterThan(bitErrorRate(0.3));
  });
});

describe("reception", () => {
  it.each([
    [0, "clear", "clear", "clear"],
    [40, "noisy", "clear", "clear"],
    [62, "noisy", "noisy", "clear"],
    [85, "lost", "lost", "noisy"],
    [100, "lost", "lost", "lost"],
  ])("at %i is AM %s, FM %s, digital %s", (distance, am, fm, digital) => {
    expect(reception("am", distance)).toBe(am);
    expect(reception("fm", distance)).toBe(fm);
    expect(reception("digital", distance)).toBe(digital);
  });
});

describe("dcsBits", () => {
  it("starts with the code's octal digits, lowest bit first", () => {
    for (const code of dcsCodes) {
      const bits = dcsBits(code);
      expect(bits).toHaveLength(23);
      const sent = bits
        .slice(0, 9)
        .reduce((sum, bit, i) => sum + (bit << i), 0);
      expect(sent.toString(8).padStart(3, "0")).toBe(code);
    }
  });
});
