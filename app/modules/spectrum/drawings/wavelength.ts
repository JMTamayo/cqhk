import type { Surface } from "./canvas";

export type ThingId = "field" | "bus" | "bicycle" | "shoe";

type Labels = {
  /** Length of the wave, such as "11 m". */
  size: string;
  things: Record<ThingId, string>;
};

type Box = { x: number; y: number; w: number; h: number };
type Tones = { soft: string; panel: string };

/**
 * Something known, laid in a row as a ruler for the wave. Sizes in meters;
 * it shows for waves between `from` and `to`.
 */
type Thing = {
  id: ThingId;
  width: number;
  height: number;
  from: number;
  to: number;
  draw: (c: CanvasRenderingContext2D, box: Box, tones: Tones) => void;
};

const things: readonly Thing[] = [
  {
    id: "field",
    width: 105,
    height: 26,
    from: 45.6,
    to: Number.POSITIVE_INFINITY,
    draw: drawField,
  },
  { id: "bus", width: 12, height: 3.2, from: 8, to: 45.6, draw: drawBus },
  {
    id: "bicycle",
    width: 1.75,
    height: 1.02,
    from: 1.1,
    to: 8,
    draw: drawBicycle,
  },
  { id: "shoe", width: 0.3, height: 0.12, from: 0, to: 1.1, draw: drawShoe },
];

/** The thing that measures a wave of this length. */
export function thingFor(length: number): Thing {
  const last = things[things.length - 1];
  return things.find(({ from }) => length >= from) ?? last;
}

const mono = '"B612 Mono", ui-monospace, monospace';

/** A wave of `length` meters over things of known size, all to one scale. */
export function drawWavelength(
  { context: c, width, height, color }: Surface,
  length: number,
  waveToken: string,
  labels: Labels,
) {
  const ink = color("--color-heading");
  const soft = color("--color-on-panel-soft");
  const panel = color("--color-panel");
  const left = 14;
  const ground = height - 30;
  const span = Math.min(width * 0.74, 240);
  const right = left + span;
  const scale = span / length;

  c.globalAlpha = 0.6;
  line(c, soft, 1, [
    [0, ground + 0.5],
    [width, ground + 0.5],
  ]);

  for (const thing of things) {
    const alpha = presence(thing, length);
    if (alpha <= 0.01) continue;
    const w = thing.width * scale;
    const h = thing.height * scale;
    const count = Math.ceil(length / thing.width - 0.04);
    // What the wave covers is darker than what is left over.
    for (const [from, to, tone] of [
      [0, right, 0.85],
      [right, width, 0.25],
    ]) {
      c.save();
      c.beginPath();
      c.rect(from, 0, to - from, height);
      c.clip();
      c.globalAlpha = alpha * tone;
      for (let i = 0; i < count; i++) {
        c.fillStyle = soft;
        c.strokeStyle = soft;
        const box = { x: left + i * w, y: ground - h, w, h };
        thing.draw(c, box, { soft, panel });
      }
      c.restore();
    }
    c.globalAlpha = alpha;
    c.fillStyle = soft;
    c.font = `13px ${mono}`;
    c.textAlign = "left";
    c.fillText(labels.things[thing.id], left, ground + 20);
  }

  c.globalAlpha = 0.5;
  c.setLineDash([3, 5]);
  for (const x of [left, right]) {
    line(c, soft, 1, [
      [x, 30],
      [x, ground],
    ]);
  }
  c.setLineDash([]);

  // One wave always has the same width on screen: the things change instead.
  const wave = (from: number, to: number) => {
    const points: Point[] = [];
    for (let x = from; x <= to; x += 1.5) {
      const turn = ((x - left) / span) * 2 * Math.PI;
      points.push([x, 58 - 20 * Math.cos(turn)]);
    }
    c.lineJoin = "round";
    line(c, color(waveToken), 3, points);
  };
  c.globalAlpha = 1;
  wave(left, right);
  c.globalAlpha = 0.28;
  wave(right, width);

  c.globalAlpha = 1;
  line(c, ink, 1.5, [
    [left, 22],
    [right, 22],
  ]);
  for (const x of [left, right]) {
    line(c, ink, 1.5, [
      [x, 16],
      [x, 28],
    ]);
  }
  c.font = `bold 15px ${mono}`;
  c.textAlign = "center";
  const middle = left + span / 2;
  const room = c.measureText(labels.size).width + 16;
  c.fillStyle = panel;
  c.fillRect(middle - room / 2, 10, room, 24);
  c.fillStyle = ink;
  c.fillText(labels.size, middle, 27);
}

/** Near its limits a thing gives way to the next one. */
function presence({ from, to }: Thing, length: number): number {
  const fade = (ratio: number) => {
    const t = Math.max(0, Math.min(1, ratio / 0.06));
    return t * t * (3 - 2 * t);
  };
  const arriving = from === 0 ? 1 : fade(Math.log(length / from));
  return Math.min(arriving, fade(Math.log(to / length)));
}

type Point = [x: number, y: number];

function line(
  c: CanvasRenderingContext2D,
  color: string,
  width: number,
  points: readonly Point[],
) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  for (const [x, y] of points) c.lineTo(x, y);
  c.stroke();
}

function drawField(c: CanvasRenderingContext2D, box: Box, { panel }: Tones) {
  const { x, y, w, h } = box;
  c.beginPath();
  c.moveTo(x + w * 0.1, y);
  c.lineTo(x + w * 0.9, y);
  c.lineTo(x + w, y + h);
  c.lineTo(x, y + h);
  c.fill();
  const thick = Math.max(1, w * 0.008);
  line(c, panel, thick, [
    [x + w / 2, y],
    [x + w / 2, y + h],
  ]);
  c.beginPath();
  c.ellipse(x + w / 2, y + h / 2, w * 0.09, h * 0.2, 0, 0, 2 * Math.PI);
  c.stroke();
  for (const end of [0, 1]) {
    const at = (v: number) => x + w * (end ? 1 - v : v);
    line(c, panel, thick, [
      [at(0.075), y + h * 0.25],
      [at(0.2), y + h * 0.25],
      [at(0.18), y + h * 0.75],
      [at(0.025), y + h * 0.75],
    ]);
  }
}

function drawBus(
  c: CanvasRenderingContext2D,
  { x, y, w, h }: Box,
  { soft, panel }: Tones,
) {
  c.beginPath();
  c.roundRect(x + w * 0.01, y, w * 0.98, h * 0.86, h * 0.12);
  c.fill();
  c.fillStyle = panel;
  for (let i = 0; i < 6; i++) {
    c.fillRect(x + w * (0.05 + i * 0.13), y + h * 0.17, w * 0.1, h * 0.3);
  }
  c.fillRect(x + w * 0.85, y + h * 0.17, w * 0.1, h * 0.55);
  for (const at of [0.2, 0.7]) {
    for (const [tone, radius] of [
      [panel, 0.2],
      [soft, 0.16],
    ] as const) {
      c.fillStyle = tone;
      c.beginPath();
      c.arc(x + w * at, y + h * 0.84, h * radius, 0, 2 * Math.PI);
      c.fill();
    }
  }
}

function drawBicycle(
  c: CanvasRenderingContext2D,
  { x, y, w, h }: Box,
  { soft }: Tones,
) {
  const at = (a: number, b: number): Point => [x + w * a, y + h - w * b];
  const thick = Math.max(1.2, w * 0.02);
  const back = at(0.2, 0.19);
  const front = at(0.8, 0.19);
  const pedals = at(0.44, 0.17);
  const seat = at(0.36, 0.47);
  const fork = at(0.69, 0.47);
  c.lineWidth = thick;
  for (const [cx, cy] of [back, front]) {
    c.beginPath();
    c.arc(cx, cy, w * 0.19, 0, 2 * Math.PI);
    c.stroke();
  }
  line(c, soft, thick, [back, seat, fork, pedals, seat]);
  line(c, soft, thick, [pedals, back]);
  line(c, soft, thick, [seat, at(0.34, 0.54)]);
  line(c, soft, thick, [at(0.28, 0.545), at(0.41, 0.545)]);
  line(c, soft, thick, [front, fork, at(0.67, 0.57), at(0.75, 0.57)]);
}

function drawShoe(
  c: CanvasRenderingContext2D,
  { x, y, w, h }: Box,
  { panel }: Tones,
) {
  const at = (a: number, b: number): Point => [x + w * a, y + h * b];
  c.beginPath();
  c.moveTo(...at(0.03, 0.04));
  c.quadraticCurveTo(...at(0.16, 0.14), ...at(0.33, 0));
  c.quadraticCurveTo(...at(0.5, 0.42), ...at(0.72, 0.46));
  c.quadraticCurveTo(...at(0.97, 0.5), ...at(0.98, 0.8));
  c.lineTo(...at(0.02, 0.8));
  c.closePath();
  c.fill();
  c.beginPath();
  c.roundRect(...at(0.01, 0.85), w * 0.98, h * 0.15, h * 0.06);
  c.fill();
  for (const [i, lace] of [0.42, 0.5, 0.58].entries()) {
    line(c, panel, Math.max(1, w * 0.012), [
      at(lace, 0.2 + i * 0.1),
      at(lace - 0.07, 0.36 + i * 0.08),
    ]);
  }
}
