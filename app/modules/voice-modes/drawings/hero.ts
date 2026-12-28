import {
  type Mode,
  position,
  voice,
  voicePhase,
  voiceRate,
  type Wave,
  wavePhase,
} from "../signal";
import { drawHandheld, handheld } from "./handheld";
import type { Pen } from "./pen";

/** A voice crosses the air from one radio to another; `air` names the wave. */
export function drawHero(pen: Pen, time: number, mode: Mode, air: string) {
  const { width, height, colors } = pen;
  const color = colors[mode];
  const wide = width > 420;
  const scale = wide ? 1 : 0.7;
  const radio = { w: handheld.width * scale, h: handheld.height * scale };
  const middle = height / 2 + 12;
  const left = radio.w / 2 + handheld.button * scale + 2;
  const right = width - left;
  const start = left + radio.w / 2 + 14;
  const end = right - radio.w / 2 - 14;
  const amplitude = wide ? 46 : 34;
  const units = wide ? 2 : 1.9;
  const phase = voicePhase(time);
  const rate = voiceRate(90);
  const delay = rate * (end - start) * units;

  const drawRadio = (centre: number, from: number, side: "left" | "right") =>
    drawHandheld(pen, {
      x: centre,
      bottom: middle + radio.h / 2,
      scale,
      side,
      sending: side === "left",
      back: colors.panel,
      level: (bar) => 0.18 + 0.82 * Math.abs(voice(from - bar * 0.5)),
    });
  const tip = drawRadio(left, phase, "left");
  drawRadio(right, phase - delay, "right");
  // The one that transmits sends rings from its antenna, as on the home page.
  const ring = (time / 1.4) % 1;
  pen.ring(tip.x, tip.y, (6 + 14 * ring) * scale, color, {
    width: 2.5 * scale,
    alpha: 1 - ring,
  });

  pen.text(
    air,
    (start + end) / 2,
    wide ? middle + 72 : height - 8,
    colors.panelMuted,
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
