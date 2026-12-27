import { clamp, voice } from "../signal";
import type { Pen } from "./pen";

/** Phase of the slow voice used where the signal is seen from above. */
const slowPhase = (time: number) => 40 + 1.5 * time;

const dialSwing = 0.075;

/** Frequency of the tuned station at this moment, in MHz. */
export const dialFrequency = (time: number) =>
  100 + dialSwing * 0.85 * voice(slowPhase(time));

/** The FM dial seen from above; the newest instant is at the top. */
export function drawDial(
  pen: Pen,
  time: number,
  labels: { yours: string; other: string },
) {
  const { width, height, colors } = pen;
  const top = 50;
  const x = (mhz: number) => ((mhz - 99.8) / 0.8) * width;
  const phase = slowPhase(time);

  for (const [mhz, color, alpha] of [
    [100, colors.fm, 0.16],
    [100.4, colors.muted, 0.12],
  ] as const) {
    const left = x(mhz - 0.1);
    pen.fill(left, top, x(mhz + 0.1) - left, height - top, color, alpha);
    pen.line(x(mhz), top, x(mhz), height, colors.muted, { dash: [3, 4] });
  }
  pen.line(0, top - 8, width, top - 8, colors.faint);
  for (let i = 0; i < 7; i++) {
    const mhz = 99.9 + i / 10;
    pen.line(x(mhz), top - 14, x(mhz), top - 8, colors.muted);
    if (width > 420 || i % 2)
      pen.text(mhz.toFixed(1), x(mhz), top - 23, colors.muted);
  }
  pen.text(labels.yours, x(100), 9, colors.ink);
  pen.text(labels.other, x(100.4), 9, colors.muted);

  const trace = (
    mhz: number,
    swing: (age: number) => number,
    color: string,
    thick: number,
  ) => {
    const start = top + 6;
    const at = (y: number) => x(mhz + dialSwing * swing(y - start));
    pen.fall(at, start, height, color, thick);
    pen.dot(at(start), start, thick * 2.6, color);
  };
  trace(
    100.4,
    (age) => 0.7 * voice(phase * 0.71 + 2 - age * 0.036),
    colors.muted,
    1.4,
  );
  trace(100, (age) => 0.85 * voice(phase - age * 0.05), colors.fm, 2.4);
}

/** Channel and swing of each kind of FM, in kHz. */
export const fmWidths = [
  { id: "broadcast", channel: 200, swing: 75 },
  { id: "wide", channel: 25, swing: 5 },
  { id: "narrow", channel: 12.5, swing: 2.5 },
] as const;

/** The three widths on one scale. `zoom` goes from 0 to 100. */
export function drawWidths(
  pen: Pen,
  time: number,
  zoom: number,
  labels: { rows: { name: string; channel: string }[]; centre: string },
) {
  const { width, height, colors } = pen;
  const span = 240 * 0.1 ** (zoom / 100);
  const x = (khz: number) => width / 2 + (khz / span) * width;
  const row = (height - 30) / fmWidths.length;
  const phase = slowPhase(time);

  fmWidths.forEach(({ channel, swing }, i) => {
    const y = i * row;
    const top = y + 24;
    const tall = row - 34;
    pen.text(labels.rows[i].name, 0, y + 10, colors.ink, {
      align: "left",
      bold: true,
    });
    pen.text(labels.rows[i].channel, width, y + 10, colors.muted, {
      align: "right",
    });
    pen.clip(0, top, width, tall, () => {
      const at = (down: number) =>
        x(swing * 0.9 * voice(phase - (down - top) * 0.075));
      const left = x(-channel / 2);
      pen.fill(0, top, width, tall, colors.muted, 0.07);
      pen.fill(left, top, x(channel / 2) - left, tall, colors.fm, 0.24);
      pen.fall(at, top, top + tall, colors.fm, 2);
      pen.dot(at(top), top + 3, 4, colors.fm);
    });
  });

  let step = span > 120 ? 50 : span > 60 ? 20 : span > 28 ? 10 : 5;
  if (width < 420) step *= 2;
  const axis = height - 26;
  pen.line(0, axis, width, axis, colors.faint);
  for (
    let khz = -Math.floor(span / 2 / step) * step;
    khz <= span / 2;
    khz += step
  ) {
    pen.line(x(khz), axis, x(khz), axis + 5, colors.muted);
    if (x(khz) < 22 || x(khz) > width - 22) continue;
    const label = `${khz > 0 ? "+" : "−"}${Math.abs(khz)}`;
    pen.text(
      khz === 0 ? labels.centre : label,
      x(khz),
      axis + 16,
      colors.muted,
    );
  }
}

export type Width = "wide" | "narrow";

const swingOf = (width: Width) => (width === "wide" ? 5 : 2.5);

const passing = (pen: Pen, time: number, x: number) =>
  voice(slowPhase(time) * 1.2 - (x / pen.width) * 16);

/** The signal that arrives over the strip the receiver can read. */
export function drawMismatch(pen: Pen, time: number, sent: Width, set: Width) {
  const { width, height, colors } = pen;
  const y = (khz: number) => height / 2 - (khz / 7) * (height / 2);
  const top = y(swingOf(set) * 1.12);
  const bottom = y(-swingOf(set) * 1.12);
  pen.fill(0, top, width, bottom - top, colors.digital, 0.13);
  for (const edge of [top, bottom]) {
    pen.line(0, edge, width, edge, colors.digital, {
      width: 1.5,
      dash: [5, 4],
    });
  }
  const signal = (x: number) => y(swingOf(sent) * 1.05 * passing(pen, time, x));
  pen.curve(signal, colors.fm);
  if (swingOf(sent) <= swingOf(set)) return;
  // Red where the signal leaves the strip.
  const outside = () => pen.curve(signal, colors.danger, { width: 3 });
  pen.clip(0, 0, width, top, outside);
  pen.clip(0, bottom, width, height - bottom, outside);
}

/** The voice that comes out: broken when too wide, quiet when too narrow. */
export function drawMismatchVoice(
  pen: Pen,
  time: number,
  sent: Width,
  set: Width,
) {
  const { height, colors } = pen;
  const ratio = swingOf(sent) / swingOf(set);
  const y = (value: number) => height / 2 - 0.4 * height * value;
  const heard = (x: number) => {
    const value = ratio * passing(pen, time, x);
    if (ratio <= 1) return value;
    const rattle = Math.abs(value) > 0.8 ? 0.12 * Math.sin(x * 0.9) : 0;
    return clamp(value, -0.8, 0.8) + rattle;
  };
  pen.curve((x) => y(passing(pen, time, x)), colors.muted, {
    width: 1,
    dash: [4, 4],
  });
  pen.curve((x) => y(heard(x)), ratio > 1 ? colors.danger : colors.fm);
}
