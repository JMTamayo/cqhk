import { clamp, noise, TAU, voice, type Wave, wavePhase } from "../signal";
import { type Pen, unitsPerPixel } from "./pen";

/** AM or FM carrying a voice, with electrical noise from 0 to 1. */
export type AnalogSignal = Wave & { mode: "am" | "fm"; noise: number };

/** Where on the drawing the radio is reading right now. */
const reader = 0.7;

const said = (signal: AnalogSignal, behind: number) =>
  signal.volume * voice(signal.phase - signal.rate * behind);

const disturbance = (signal: AnalogSignal, behind: number) =>
  signal.noise * noise((signal.newest - behind) / 9);

/** Height of the wave: AM puts the voice there, and noise changes both. */
const envelope = (signal: AnalogSignal, behind: number) =>
  (signal.mode === "am" ? 1 + 0.7 * said(signal, behind) : 1) *
  Math.max(0.15, 1 + 0.38 * disturbance(signal, behind));

function drawReader(pen: Pen) {
  const x = pen.width * reader;
  pen.line(x, 0, x, pen.height, pen.colors.muted, { dash: [3, 3] });
}

/** What the radio measures at the reading line, as a share of the resting value. */
export function analogReading(signal: AnalogSignal, width: number): number {
  const behind = width * reader * unitsPerPixel(width);
  return signal.mode === "am"
    ? envelope(signal, behind)
    : 1 + 0.55 * said(signal, behind);
}

export function drawVoice(pen: Pen, signal: AnalogSignal) {
  const units = unitsPerPixel(pen.width);
  const y = (x: number) =>
    pen.height / 2 - 0.42 * pen.height * said(signal, x * units);
  drawReader(pen);
  pen.curve(y, pen.colors.ink);
  pen.dot(pen.width * reader, y(pen.width * reader), 4, pen.colors.ink);
}

export function drawAir(pen: Pen, signal: AnalogSignal) {
  const { width, height, context, colors } = pen;
  const am = signal.mode === "am";
  const color = colors[signal.mode];
  const units = unitsPerPixel(width);
  const middle = am ? height / 2 : 50;
  const amplitude = am ? height * 0.27 : 34;
  const top = (x: number) => middle - amplitude * envelope(signal, x * units);

  drawReader(pen);
  if (am) {
    context.save();
    context.globalAlpha = 0.14;
    context.fillStyle = color;
    context.beginPath();
    for (let x = 0; x <= width; x += 2) context.lineTo(x, top(x));
    for (let x = width; x >= 0; x -= 2) context.lineTo(x, 2 * middle - top(x));
    context.fill();
    context.restore();
  }
  pen.curve(
    (x) =>
      middle -
      amplitude *
        envelope(signal, x * units) *
        Math.sin(wavePhase(signal, x * units)),
    color,
    { width: 1.3, alpha: 0.9 },
  );
  if (am) pen.curve(top, colors.ink, { width: 1.6 });

  // Mark every crest: AM reads their height, FM how close together they are.
  let last: number | undefined;
  for (let x = 0; x <= width; x += 0.5) {
    const cycle = Math.floor(
      (wavePhase(signal, x * units) - Math.PI / 2) / TAU,
    );
    if (last !== undefined && cycle !== last) {
      if (am) pen.dot(x, top(x), 2.5, color);
      else pen.fill(x - 1, height - 20, 2, 16, color);
    }
    last = cycle;
  }
}

/** The voice the radio recovers: noise reaches it in AM, hardly in FM. */
export function drawRecovered(pen: Pen, signal: AnalogSignal) {
  const units = unitsPerPixel(pen.width);
  const middle = pen.height / 2;
  const scale = pen.height * 0.4;
  const color = pen.colors[signal.mode];
  const leak = signal.mode === "am" ? 0.54 : 0.09;
  const y = (x: number) => {
    const behind = x * units;
    const heard = said(signal, behind) + leak * disturbance(signal, behind);
    return middle - scale * clamp(heard, -1.2, 1.2);
  };
  drawReader(pen);
  pen.curve((x) => middle - scale * said(signal, x * units), pen.colors.muted, {
    width: 1,
    dash: [4, 4],
  });
  pen.curve(y, color);
  pen.dot(pen.width * reader, y(pen.width * reader), 4, color);
}
