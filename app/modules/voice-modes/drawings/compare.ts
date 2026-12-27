import {
  clamp,
  damage,
  hash,
  type Mode,
  noise,
  position,
  voice,
  voicePhase,
  voiceRate,
} from "../signal";
import { drawHandheld } from "./handheld";
import { type Pen, unitsPerPixel } from "./pen";

/** Your radio moving away from the one that transmits. */
export function drawRange(
  pen: Pen,
  time: number,
  distance: number,
  labels: { sender: string; receiver: string },
) {
  const { width, height, context, colors } = pen;
  const ground = height - 22;
  const sender = 26;
  const receiver = sender + 30 + ((width - 100) * distance) / 100;
  pen.line(0, ground, width, ground, colors.faint, { width: 1.5 });

  const drawRadio = (x: number, side: "left" | "right") =>
    drawHandheld(pen, {
      x,
      bottom: ground,
      scale: 0.4,
      side,
      sending: side === "left",
      back: colors.surface,
    });
  // The waves leave from the antenna and pass behind your radio.
  const tip = drawRadio(sender, "left");
  const rings = 9;
  const shift = (position(time) / 60) % 1;
  for (let i = 0; i < rings; i++) {
    const radius = ((i + shift) / rings) * (width - 30);
    context.save();
    context.globalAlpha = 0.75 * (1 - radius / width) ** 2.2;
    context.strokeStyle = colors.digital;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(tip.x, tip.y, radius, -0.42, 0.28);
    context.stroke();
    context.restore();
  }
  drawRadio(receiver, "right");
  pen.text(labels.sender, 0, ground + 13, colors.muted, { align: "left" });
  if (receiver > 150) {
    const x = Math.min(width, receiver + 32);
    pen.text(labels.receiver, x, ground + 13, colors.ink, { align: "right" });
  }
}

/** The voice each mode recovers at a distance, over the original. */
export function drawReception(
  pen: Pen,
  time: number,
  mode: Mode,
  distance: number,
) {
  const { height, colors } = pen;
  const units = unitsPerPixel(pen.width);
  const lost = damage(mode, distance);
  const y = (value: number) => height / 2 - 0.4 * height * value;
  const said = (x: number) =>
    0.8 * voice(voicePhase(time) * 1.33 - voiceRate(120) * x * units);
  const heard = (x: number) => {
    const at = position(time) - x * units;
    if (mode === "digital") {
      return hash(Math.floor(at / 42)) < lost ? 0 : said(x);
    }
    const kept = mode === "fm" ? Math.max(0.1, 1 - 0.6 * lost) : 1;
    const hiss = 0.7 * noise(at / 5) + 0.5 * noise(at / 2);
    return clamp(said(x) * kept + 1.1 * lost * hiss, -1.2, 1.2);
  };
  pen.curve((x) => y(said(x)), colors.muted, { width: 1, dash: [4, 4] });
  pen.curve((x) => y(heard(x)), colors[mode], { width: 1.8 });
}
