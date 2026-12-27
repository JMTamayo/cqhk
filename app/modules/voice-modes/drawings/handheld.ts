import type { Pen } from "./pen";

/**
 * The same handheld radio as in the home hero (app/features/home/Hero.tsx),
 * with its measures: a body of 70 by 104 and an antenna 44 tall, at scale 1.
 */
export const handheld = { width: 70, height: 104, antenna: 44, button: 5 };

type Options = {
  /** Middle of the body. */
  x: number;
  /** Where the body ends. */
  bottom: number;
  scale: number;
  /** Side of the antenna and the button. */
  side: "left" | "right";
  /** The screen is orange on the radio that sends and blue on the other. */
  sending: boolean;
  /** Color behind the radio, also used for the bars on the screen. */
  back: string;
  /** Height from 0 to 1 of each of the five bars; without it there are none. */
  level?: (bar: number) => number;
};

/** Draws the radio and returns the tip of its antenna. */
export function drawHandheld(
  { context: c, colors }: Pen,
  { x, bottom, scale, side, sending, back, level }: Options,
): { x: number; y: number } {
  const { width, height, antenna, button } = handheld;
  const half = width / 2;
  const mirror = side === "left" ? 1 : -1;
  const antennaX = -21 * mirror;
  // Thin lines would fade away on the small ones.
  const line = (thickness: number) => {
    c.lineWidth = Math.max(thickness, 1.4 / scale);
  };

  c.save();
  // From here on, the origin is the middle of the top of the body.
  c.translate(x, bottom - height * scale);
  c.scale(scale, scale);
  c.lineCap = "round";
  c.lineJoin = "round";
  c.strokeStyle = colors.ink;

  line(3.5);
  c.beginPath();
  c.moveTo(antennaX, 0);
  c.lineTo(antennaX, -antenna);
  c.stroke();
  c.fillStyle = colors.ink;
  c.beginPath();
  c.arc(antennaX, -antenna - 2, 4.5, 0, 2 * Math.PI);
  c.fill();

  c.fillStyle = back;
  c.beginPath();
  c.roundRect(-half, 0, width, height, 8);
  c.fill();
  c.stroke();

  line(2);
  c.beginPath();
  c.roundRect(mirror === 1 ? -half - button : half, 26, button, 24, 1.5);
  c.stroke();

  line(2.5);
  c.fillStyle = sending ? colors.am : colors.digital;
  c.beginPath();
  c.roundRect(-25, 12, 50, 30, 3);
  c.fill();
  c.stroke();
  if (level) {
    c.fillStyle = back;
    for (let bar = 0; bar < 5; bar++) {
      const tall = 18 * level(bar);
      c.fillRect(-18 + bar * 8, 36 - tall, 4, tall);
    }
  }

  line(3);
  c.beginPath();
  for (const row of [64, 78]) {
    c.moveTo(-19, row);
    c.lineTo(19, row);
  }
  c.stroke();
  c.restore();

  return {
    x: x + antennaX * scale,
    y: bottom - (height + antenna + 2) * scale,
  };
}
