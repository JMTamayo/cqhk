import {
  type Mode,
  position,
  voice,
  voicePhase,
  voiceRate,
  type Wave,
  wavePhase,
} from "../signal";
import type { Pen } from "./pen";

/** The hero block is dark in both themes, so its colors are fixed. */
const colors = {
  am: "#ff955c",
  fm: "#b78aff",
  digital: "#69c3ff",
  ink: "#e0e5ed",
  muted: "#869ab8",
};

type Labels = { voice: string; air: string; output: string };

/** A voice goes into one radio, crosses the air and comes out of another. */
export function drawHero(pen: Pen, time: number, mode: Mode, labels: Labels) {
  const { width, height } = pen;
  const color = colors[mode];
  const wide = width > 620;
  const radio = wide ? { w: 58, h: 104 } : { w: 40, h: 74 };
  const middle = height / 2 + 12;
  const left = wide ? width * 0.25 : radio.w / 2 + 2;
  const right = width - left;
  const start = left + radio.w / 2 + 14;
  const end = right - radio.w / 2 - 14;
  const amplitude = wide ? 46 : 34;
  const units = wide ? 2 : 1.9;
  const phase = voicePhase(time);
  const rate = voiceRate(90);
  const delay = rate * (end - start) * units;

  const drawRadio = (centre: number, from: number, sending: boolean) => {
    const x = centre - radio.w / 2;
    const y = middle - radio.h / 2;
    const screen = radio.h * 0.3;
    pen.outline(x, y, radio.w, radio.h, colors.ink, { width: 2 });
    pen.line(x + 10, y, x + 10, y - 30, colors.ink, { width: 3 });
    if (sending) pen.dot(x + 10, y - 34, 4, color);
    pen.outline(
      x + 8,
      y + 12,
      radio.w - 16,
      screen,
      sending ? color : colors.ink,
      { width: 1.5 },
    );
    const bar = (radio.w - 24) / 5;
    for (let i = 0; i < 5; i++) {
      const level = 0.18 + 0.82 * Math.abs(voice(from - i * 0.5));
      const tall = level * (screen - 8);
      const foot = y + 8 + screen;
      pen.fill(x + 12 + i * bar, foot - tall, bar - 2, tall, color, 0.95);
    }
    for (let i = 0; i < 3; i++) {
      const row = y + radio.h * 0.62 + i * 9;
      pen.line(x + 14, row, x + radio.w - 14, row, colors.muted, {
        width: 1.5,
      });
    }
  };
  drawRadio(left, phase, true);
  drawRadio(right, phase - delay, false);

  if (wide) {
    const stop = left - radio.w / 2 - 12;
    const resume = right + radio.w / 2 + 12;
    pen.curve(
      (x) => middle - 30 * voice(phase + rate * (stop - x) * units),
      colors.ink,
      { to: stop },
    );
    pen.curve(
      (x) => middle - 30 * voice(phase - delay - rate * (x - resume) * units),
      colors.ink,
      { from: resume },
    );
    pen.text(labels.voice, stop / 2, middle + 72, colors.muted);
    pen.text(labels.output, (resume + width) / 2, middle + 72, colors.muted);
  }
  pen.text(
    labels.air,
    (start + end) / 2,
    wide ? middle + 72 : height - 8,
    colors.muted,
  );

  const envelope = (x: number) =>
    0.58 * (1 + 0.7 * voice(phase - rate * (x - start) * units));
  if (mode === "am") {
    for (const side of [1, -1]) {
      pen.curve((x) => middle - side * amplitude * envelope(x), colors.ink, {
        width: 1.5,
        from: start,
        to: end,
        dash: [4, 4],
        alpha: 0.7,
      });
    }
  }
  const wave: Wave = {
    mode,
    newest: position(time),
    phase,
    rate,
    volume: 0.9,
  };
  pen.curve(
    (x) =>
      middle -
      amplitude *
        (mode === "am" ? envelope(x) : 0.85) *
        Math.sin(wavePhase(wave, (x - start) * units)),
    color,
    { width: 1.6, from: start, to: end },
  );
}
