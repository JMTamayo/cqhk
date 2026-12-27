/**
 * The signals behind the drawings: a voice, noise, and the wave each mode
 * makes with them. Everything is a pure function of its input (the "random"
 * values too), so a drawing shows the same signal at any size or frame rate.
 *
 * Distances are in drawing units, not metres: the waves are far slower and
 * longer than real ones, so they can be seen.
 */
export const modes = ["am", "fm", "digital"] as const;

export type Mode = (typeof modes)[number];

export const TAU = 2 * Math.PI;

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/* ---- Time: how far each thing has moved after `time` seconds ---- */

/**
 * How fast the waves travel, in units per second: two crests go by each
 * second, slow enough to follow one with the eye.
 */
const speed = 55;

/** Position of the newest point of the wave. */
export const position = (time: number) => 6000 + speed * time;

/** Voice radians per unit, for a pitch between 50 (low) and 180 (high). */
export const voiceRate = (pitch: number) => (TAU * pitch) / 100 / 620;

/** Phase of a voice of that pitch at its newest point. */
export const voicePhase = (time: number, pitch = 90) =>
  40 + speed * voiceRate(pitch) * time;

/* ---- Voice and noise ---- */

/** The voice at a phase, between -1 and 1. */
export const voice = (phase: number) =>
  0.68 * Math.sin(phase) + 0.32 * Math.sin(2 * phase + 0.8);

/** Integral of `voice`, which FM needs: its phase adds up the voice. */
export const voiceIntegral = (phase: number) =>
  -(0.68 * Math.cos(phase) + 0.16 * Math.cos(2 * phase + 0.8));

/** A fixed "random" number between 0 and 1 for each integer. */
export function hash(index: number): number {
  const s = Math.sin(index * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Smooth noise along a line, roughly between -1.5 and 1.5. */
export function noise(at: number): number {
  const i = Math.floor(at);
  const point = (n: number) => hash(n) + hash(n + 5000) - 1;
  const f = at - i;
  const ease = f * f * (3 - 2 * f);
  return (point(i) + (point(i + 1) - point(i)) * ease) * 1.5;
}

/* ---- Digital symbols: four frequencies, two bits each ---- */

export type Level = 3 | 1 | -1 | -3;

const levels = [3, 1, -1, -3] as const;

/** Bits each frequency stands for in DMR. */
export const levelBits: Record<Level, string> = {
  3: "01",
  1: "00",
  [-1]: "10",
  [-3]: "11",
};

/** The frequency sent at each position of the sequence. */
export const sentLevel = (index: number): Level =>
  levels[Math.floor(hash(index * 3 + 1) * 4)];

/** Bell-shaped noise at the centre of a symbol. */
export const symbolNoise = (index: number) =>
  (hash(index * 7 + 2) +
    hash(index * 7 + 3) +
    hash(index * 7 + 4) +
    hash(index * 7 + 5) -
    2) *
  1.75;

/** What arrives at the centre of a symbol, with noise from 0 to 1. */
export const receivedValue = (index: number, amount: number) =>
  sentLevel(index) + symbolNoise(index) * amount * 2;

/** The radio picks the nearest of the four frequencies. */
export function readLevel(value: number): Level {
  if (value > 2) return 3;
  if (value > 0) return 1;
  return value > -2 ? -1 : -3;
}

/** Share of bits misread with that much noise, from 0 to 1. */
export function bitErrorRate(amount: number): number {
  const symbols = 400;
  let wrong = 0;
  for (let i = 0; i < symbols; i++) {
    const sent = levelBits[sentLevel(i)];
    const read = levelBits[readLevel(receivedValue(i, amount))];
    if (sent[0] !== read[0]) wrong++;
    if (sent[1] !== read[1]) wrong++;
  }
  return wrong / (2 * symbols);
}

/** Running sum of the levels, kept because the sequence only grows. */
const levelSums = [0];

function levelSum(index: number): number {
  while (levelSums.length <= index) {
    const last = levelSums.length - 1;
    levelSums.push(levelSums[last] + sentLevel(last) / 3);
  }
  return levelSums[index];
}

/* ---- The wave on the air ---- */

const carrierRate = TAU / 28;
const symbolLength = 70;

export type Wave = {
  mode: Mode;
  /** Position of the newest point (see `position`). */
  newest: number;
  /** Phase and rate of the voice it carries. */
  phase: number;
  rate: number;
  /** Loudness of the voice, from 0 to 1. */
  volume: number;
};

/** Phase of the wave `behind` units after its newest point. */
export function wavePhase(wave: Wave, behind: number): number {
  const at = wave.newest - behind;
  const steady = carrierRate * at;
  if (wave.mode === "am") return steady;
  if (wave.mode === "fm") {
    const swing = voiceIntegral(wave.phase - wave.rate * behind) / wave.rate;
    return steady + 0.55 * carrierRate * wave.volume * swing;
  }
  const symbol = Math.floor(at / symbolLength);
  const within = at / symbolLength - symbol;
  return (
    steady +
    0.5 *
      carrierRate *
      symbolLength *
      (levelSum(symbol) + (within * sentLevel(symbol)) / 3)
  );
}

/* ---- Distance ---- */

/**
 * How much each mode suffers at a distance from 0 to 100. For AM and FM it is
 * the amount of noise; for digital, the share of the voice that is lost.
 */
export function damage(mode: Mode, distance: number): number {
  const d = distance / 100;
  if (mode === "am") return 0.04 + 0.15 * d + 0.95 * d * d;
  if (mode === "fm") {
    return d < 0.5 ? 0.02 : 0.02 + 1.3 * ((d - 0.5) / 0.5) ** 1.8;
  }
  return clamp((d - 0.78) / 0.12, 0, 1);
}

export type Reception = "clear" | "noisy" | "lost";

/** The same damage in words. */
export function reception(mode: Mode, distance: number): Reception {
  const amount = damage(mode, distance);
  if (mode === "digital") {
    if (amount === 0) return "clear";
    return amount < 1 ? "noisy" : "lost";
  }
  if (amount < 0.1) return "clear";
  return amount < 0.6 ? "noisy" : "lost";
}

/* ---- DCS ---- */

/** The 23 bits sent on the air for some DCS codes, first bit lowest. */
const dcsWords = {
  "023": 0x763813,
  "026": 0x65d816,
  "031": 0x51f819,
  "754": 0x20f9ec,
} as const;

export type DcsCode = keyof typeof dcsWords;

export const dcsCodes = ["023", "026", "031", "754"] as const;

export const dcsLength = 23;

export function dcsBits(code: DcsCode): number[] {
  return Array.from({ length: dcsLength }, (_, i) => (dcsWords[code] >> i) & 1);
}
