import {
  clamp,
  hash,
  levelBits,
  noise,
  readLevel,
  receivedValue,
  sentLevel,
  symbolNoise,
} from "../signal";
import type { Pen } from "./pen";

/** Each 20 ms of voice becomes 49 bits, drawn as a 7 × 7 square. */
export function drawVocoder(pen: Pen, time: number) {
  const { width, height, colors } = pen;
  const count = width < 480 ? 4 : 6;
  const piece = width / count;
  const at = 50 + 0.35 * time;
  const first = Math.floor(at);
  const tall = 82;
  const square = Math.min(piece - 14, height - tall - 34);
  const cell = square / 7;
  const gate = width * 0.62;

  pen.curve(
    (x) => {
      const u = x / piece + at;
      const loud = 0.55 + 0.45 * Math.sin(u * 1.9);
      const wave = 0.6 * Math.sin(u * 17) + 0.4 * Math.sin(u * 29);
      return tall / 2 - 32 * loud * wave;
    },
    colors.ink,
    { width: 1.6 },
  );
  for (let i = 0; i <= count; i++) {
    const id = first + i;
    const x = (id - at) * piece;
    const done = clamp((gate - x) / piece, 0, 1);
    pen.line(x, 0, x, tall, colors.faint, { dash: [3, 4] });
    if (done === 0) continue;
    pen.fill(x + 2, 0, piece - 4, tall, colors.digital, 0.12 * done);
    pen.text("20 ms", x + piece / 2, tall + 14, colors.muted);
    for (let bit = 0; bit < 49 * done; bit++) {
      const left = x + (piece - square) / 2 + (bit % 7) * cell;
      const top = tall + 32 + Math.floor(bit / 7) * cell;
      if (hash(id * 61 + bit) > 0.5) {
        pen.fill(left + 0.5, top + 0.5, cell - 1, cell - 1, colors.digital);
      } else {
        pen.outline(left + 1, top + 1, cell - 2, cell - 2, colors.faint);
      }
    }
  }
  pen.line(gate, 0, gate, tall, colors.digital, { width: 2 });
}

/** Distance between two neighbouring frequencies, in pixels. */
const gap = 13;

const symbolsAcross = (pen: Pen) => (pen.width < 480 ? 8 : 14);

const symbolAt = (time: number) => 400 + 0.7 * time;

/** The frequency gliding from one symbol to the next. */
function glide(at: number): number {
  const i = Math.floor(at - 0.5);
  const ease = (1 - Math.cos(Math.PI * (at - 0.5 - i))) / 2;
  return sentLevel(i) + (sentLevel(i + 1) - sentLevel(i)) * ease;
}

function drawGuides(pen: Pen, middle: number) {
  for (const level of [3, 1, -1, -3]) {
    const y = middle - level * gap;
    pen.line(0, y, pen.width, y, pen.colors.faint, { dash: [3, 4] });
  }
}

/** Pairs of bits sent as jumps between four frequencies. */
export function drawSentSymbols(pen: Pen, time: number) {
  const { width, colors } = pen;
  const middle = 82;
  const count = symbolsAcross(pen);
  const size = width / count;
  const at = symbolAt(time);
  drawGuides(pen, middle);
  pen.curve((x) => middle - gap * glide(x / size + at), colors.digital, {
    width: 2.4,
  });
  for (let i = 0; i <= count; i++) {
    const id = Math.floor(at) + i;
    const x = (id - at + 0.5) * size;
    const level = sentLevel(id);
    pen.text(levelBits[level], x, 12, colors.ink, { bold: true });
    pen.dot(x, middle - gap * level, 3.5, colors.digital);
  }
}

/** The same jumps with noise from 0 to 1, and the bits the radio reads. */
export function drawReadSymbols(pen: Pen, time: number, amount: number) {
  const { width, colors } = pen;
  const middle = 62;
  const count = symbolsAcross(pen);
  const size = width / count;
  const at = symbolAt(time);
  const y = (value: number) => middle - gap * clamp(value, -4.6, 4.6);
  drawGuides(pen, middle);
  pen.curve(
    (x) => {
      const u = x / size + at;
      const i = Math.floor(u);
      // At the centre of a symbol the noise is exactly what the radio reads.
      const centre = Math.sin(Math.PI * (u - i));
      const shake =
        symbolNoise(i) * centre + 0.8 * noise(u * 9) * (1 - centre * centre);
      return y(glide(u) + 2 * amount * shake);
    },
    colors.muted,
    { width: 1.4 },
  );
  for (let i = 0; i <= count; i++) {
    const id = Math.floor(at) + i;
    const x = (id - at) * size;
    const value = receivedValue(id, amount);
    const read = readLevel(value);
    const wrong = read !== sentLevel(id);
    const color = wrong ? colors.danger : colors.digital;
    pen.dot(x + size / 2, y(value), 4.5, color);
    pen.fill(x + 1, 126, size - 2, 24, color, 0.2);
    if (wrong) pen.outline(x + 2, 127, size - 4, 22, color, { width: 2 });
    pen.text(levelBits[read], x + size / 2, 139, colors.ink);
  }
}

/** The talkgroup speaking in each time slot of the example repeater. */
export const slotTalkgroups = { 1: 10, 2: 20 } as const;

export const repeaterColor = 1;

export type DmrSettings = {
  color: number;
  slot: keyof typeof slotTalkgroups;
  talkgroup: number;
};

/** Two conversations taking turns; with `settings`, only what gets through. */
export function drawSlots(pen: Pen, time: number, settings?: DmrSettings) {
  const { width, height, colors } = pen;
  const count = width < 480 ? 4 : 8;
  const size = width / count;
  const at = 40 + 0.5 * time;
  for (let i = 0; i <= count; i++) {
    const id = Math.floor(at) + i;
    const slot = id % 2 === 0 ? 1 : 2;
    const talkgroup = slotTalkgroups[slot];
    const color = slot === 1 ? colors.digital : colors.fm;
    const x = (id - at) * size;
    const heard =
      !settings ||
      (settings.color === repeaterColor &&
        settings.slot === slot &&
        settings.talkgroup === talkgroup);
    pen.outline(x + 3, 2, size - 6, height - 4, heard ? color : colors.faint, {
      width: 1.5,
      dash: heard ? [] : [3, 4],
    });
    if (!heard) continue;
    pen.fill(x + 3, 2, size - 6, height - 4, color, 0.16);
    pen.text(`Slot ${slot}`, x + size / 2, 17, colors.ink, { bold: true });
    pen.text(`TG ${talkgroup}`, x + size / 2, 34, colors.muted);
    pen.curve(
      (at) => {
        const u = (at - x - 11) / (size - 22);
        const wave =
          0.6 * Math.sin(u * 38 + id * 1.7) + 0.4 * Math.sin(u * 61 + id);
        return 60 - 13 * Math.sin(Math.PI * u) * wave;
      },
      color,
      { width: 1.6, from: x + 11, to: x + size - 11 },
    );
  }
}
