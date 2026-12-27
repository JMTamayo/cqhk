import { clamp, damage, type Mode, TAU } from "../signal";

/** Samples per second of every clip: the width of a phone call or a radio. */
export const sampleRate = 8000;

const frame = 160; // 20 ms, like a real vocoder
const order = 10;

/** Filter that describes the shape of the sound around a frame (LPC). */
function shapeOf(sound: Float32Array, start: number): number[] {
  const size = 240;
  const windowed = Array.from({ length: size }, (_, i) => {
    const taper = 0.54 - 0.46 * Math.cos((TAU * i) / (size - 1));
    return (sound[start - 40 + i] ?? 0) * taper;
  });
  const correlation = Array.from({ length: order + 1 }, (_, lag) => {
    let sum = 0;
    for (let i = 0; i < size - lag; i++) sum += windowed[i] * windowed[i + lag];
    return sum;
  });
  // Levinson-Durbin recursion; the small extra keeps silence stable.
  let error = correlation[0] * 1.001 + 1e-6;
  let shape = [1];
  for (let i = 1; i <= order; i++) {
    let sum = correlation[i];
    for (let j = 1; j < i; j++) sum += shape[j] * correlation[i - j];
    const k = -sum / error;
    const next = [...shape, k];
    for (let j = 1; j < i; j++) next[j] = shape[j] + k * shape[i - j];
    shape = next;
    error *= 1 - k * k;
  }
  return shape;
}

/**
 * Gives a sound the slightly metallic tone of a digital radio. It is not the
 * AMBE vocoder of DMR but an older idea with a similar result: every 20 ms it
 * keeps the shape of the sound and one in four samples of the rest.
 */
export function vocode(sound: Float32Array): Float32Array {
  const length = sound.length;
  const shapes: number[][] = [];
  const rest = new Float32Array(length);
  for (let start = 0; start < length; start += frame) {
    const shape = shapeOf(sound, start);
    shapes.push(shape);
    for (let i = start; i < Math.min(length, start + frame); i++) {
      for (let j = 0; j <= order; j++)
        rest[i] += shape[j] * (sound[i - j] ?? 0);
    }
  }

  // Low-pass the rest before thinning it out.
  const taps = Array.from({ length: 17 }, (_, i) => {
    const n = i - 8;
    const sinc = n === 0 ? 0.25 : Math.sin((Math.PI * n) / 4) / (Math.PI * n);
    return sinc * (0.54 + 0.46 * Math.cos((Math.PI * n) / 8));
  });
  const out = new Float32Array(length);
  const gains = shapes.map((shape, f) => {
    const start = f * frame;
    let before = 0;
    let after = 0;
    for (let i = start; i < Math.min(length, start + frame); i++) {
      let value = 0;
      if (i % 4 === 0) {
        for (let n = 0; n < taps.length; n++)
          value += 4 * taps[n] * (rest[i + n - 8] ?? 0);
      }
      for (let j = 1; j <= order; j++) value -= shape[j] * (out[i - j] ?? 0);
      out[i] = value;
      before += sound[i] ** 2;
      after += value ** 2;
    }
    return Math.min(2, Math.sqrt(before / (after + 1e-9)));
  });

  // Match the loudness of the original, gliding between frames to avoid clicks.
  return out.map((value, i) => {
    const at = (i - frame / 2) / frame;
    const from = Math.max(0, Math.floor(at));
    const to = Math.min(gains.length - 1, from + 1);
    const mix = clamp(at - from, 0, 1);
    return clamp(
      value * (gains[from] * (1 - mix) + gains[to] * mix),
      -0.95,
      0.95,
    );
  });
}

/** Loudness (RMS) of the noise clips, close to that of the melody. */
const noiseLoudness = 0.16;

/** AM: even noise with crackles. FM: hiss, stronger in the high tones. */
export function noiseClip(mode: "am" | "fm", seconds = 7): Float32Array {
  const clip = new Float32Array(sampleRate * seconds);
  let last = 0;
  let crackle = 0;
  let sum = 0;
  for (let i = 0; i < clip.length; i++) {
    const white = Math.random() * 2 - 1;
    if (mode === "fm") {
      clip[i] = white - 0.75 * last;
      last = white;
    } else {
      if (Math.random() < 0.0006) crackle = 2 + Math.random() * 3;
      clip[i] = white * (1 + crackle);
      crackle *= 0.985;
    }
    sum += clip[i] ** 2;
  }
  const gain = noiseLoudness / Math.sqrt(sum / clip.length);
  return clip.map((value) => clamp(value * gain, -0.8, 0.8));
}

/** How loud the melody and the noise are at a distance from 0 to 100. */
export function levelsAt(
  mode: Mode,
  distance: number,
): { melody: number; noise: number } {
  const lost = damage(mode, distance);
  // Digital never lets noise through: it loses bursts (see ModePlayer).
  if (mode === "digital") return { melody: 1, noise: 0 };
  const melody =
    mode === "am"
      ? Math.max(0.05, 1 - 0.55 * lost)
      : Math.max(0.04, 1 - 0.8 * lost);
  return { melody, noise: lost ** 1.3 };
}
