import { TAU } from "../signal";
import { sampleRate } from "./dsp";

/** Length of a beat, in seconds. */
const beat = 0.3;
const beats = 20;

/** The tune, written for this page: [beat, MIDI note, loudness]. */
const notes = [
  // Melody
  [0, 67, 1],
  [1, 72, 0.9],
  [2, 76, 1],
  [3, 79, 0.9],
  [4, 76, 0.8],
  [5, 74, 0.9],
  [6, 72, 1],
  [8, 69, 1],
  [9, 72, 0.9],
  [10, 77, 1],
  [11, 76, 0.9],
  [12, 74, 0.8],
  [13, 71, 0.9],
  [14, 72, 1],
  // Bass
  [0, 48, 0.7],
  [4, 52, 0.6],
  [8, 53, 0.7],
  [12, 55, 0.7],
  [14, 48, 0.7],
] as const;

/** Loudness of each harmonic of a note. */
const harmonics = [1, 0.45, 0.28, 0.12];
/** Highest tone a radio lets through, in Hz. */
const highest = 3400;
/** How long a note rings, in seconds. */
const ring = 1.4;

/** Loudness (RMS) of the tune, close to that of the noise clips. */
const loudness = 0.14;

/** A short tune of soft plucked notes that loops, about six seconds long. */
export function melodyClip(): Float32Array {
  const clip = new Float32Array(Math.round(sampleRate * beat * beats));
  for (const [at, note, volume] of notes) {
    const pitch = 440 * 2 ** ((note - 69) / 12);
    const start = Math.round(at * beat * sampleRate);
    const end = Math.min(clip.length, start + ring * sampleRate);
    for (let i = start; i < end; i++) {
      const time = (i - start) / sampleRate;
      const attack = Math.min(1, time / 0.008);
      const release = Math.min(1, (ring - time) / 0.05);
      const envelope = attack * release * Math.exp(-3.2 * time);
      harmonics.forEach((level, above) => {
        const hertz = pitch * (above + 1);
        if (hertz > highest) return;
        // High harmonics fade first, like a string.
        const fade = Math.exp(-2.2 * above * time);
        clip[i] +=
          volume * envelope * level * fade * Math.sin(TAU * hertz * time);
      });
    }
  }
  const power = clip.reduce((sum, value) => sum + value * value, 0);
  const gain = loudness / Math.sqrt(power / clip.length);
  return clip.map((value) => value * gain);
}
