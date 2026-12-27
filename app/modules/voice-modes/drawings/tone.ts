import { type DcsCode, dcsBits, dcsLength, TAU } from "../signal";
import type { Pen } from "./pen";

export type ToneKey =
  | { kind: "ctcss"; sent: number; expected: number }
  | {
      kind: "dcs";
      sent: DcsCode;
      expected: DcsCode;
      /** Bits of the code already read, up to 23. */
      read: number;
    };

/** The speaker opens when the key has been read and it is the expected one. */
export function speakerState(key: ToneKey): "reading" | "open" | "closed" {
  if (key.kind === "dcs" && key.read < dcsLength) return "reading";
  return key.sent === key.expected ? "open" : "closed";
}

const talk = (seconds: number) =>
  (0.55 + 0.45 * Math.sin(TAU * 31 * seconds)) *
  (0.6 * Math.sin(TAU * 640 * seconds) + 0.4 * Math.sin(TAU * 910 * seconds));

/** Real seconds shown at x: about 60 ms across, slowed down 250 times. */
const instant = (pen: Pen, time: number, x: number) =>
  1 + 0.004 * time - (x / pen.width) * 0.06 * Math.min(1, pen.width / 560);

/** The voice riding on the tone or the code. */
export function drawKeyedVoice(pen: Pen, time: number, key: ToneKey) {
  const { width, height, colors } = pen;
  const bits = key.kind === "dcs" ? dcsBits(key.sent) : [];
  const under = (x: number) => {
    if (key.kind === "ctcss")
      return Math.sin(TAU * key.sent * instant(pen, time, x));
    const bit = Math.min(dcsLength - 1, Math.floor((x / width) * dcsLength));
    return bits[bit] ? 0.9 : -0.9;
  };
  pen.curve(
    (x) =>
      height / 2 -
      height * (0.25 * under(x) + 0.19 * talk(instant(pen, time, x))),
    colors.ink,
    { width: 1.2 },
  );
  pen.curve((x) => height / 2 - height * 0.25 * under(x), colors.fm, {
    width: 2.4,
  });
  if (key.kind === "dcs" && key.read < dcsLength) {
    const x = (key.read / dcsLength) * width;
    pen.line(x, 0, x, height, colors.muted, { width: 1.5, dash: [3, 3] });
  }
}

/** The key that arrives against the one the radio expects. */
export function drawKeys(pen: Pen, time: number, key: ToneKey) {
  const { width, height, colors } = pen;
  if (key.kind === "ctcss") {
    const tone = (hertz: number) => (x: number) =>
      height / 2 -
      height * 0.36 * Math.sin(TAU * hertz * instant(pen, time, x));
    pen.curve(tone(key.sent), colors.fm, { width: 2.4 });
    pen.curve(tone(key.expected), colors.ink, { width: 1.5, dash: [4, 4] });
    return;
  }
  const cell = width / dcsLength;
  const tall = height / 2 - 3;
  const sent = dcsBits(key.sent);
  const expected = dcsBits(key.expected);
  for (let i = 0; i < dcsLength; i++) {
    const read = i < key.read;
    const equal = sent[i] === expected[i];
    for (const [bit, y, known] of [
      [sent[i], 0, read],
      [expected[i], tall + 6, true],
    ] as const) {
      const x = i * cell;
      if (read) {
        const color = equal ? colors.digital : colors.danger;
        pen.fill(x + 1, y, cell - 2, tall, color, 0.22);
      }
      pen.outline(
        x + 1.5,
        y + 0.5,
        cell - 3,
        tall - 1,
        read && !equal ? colors.danger : colors.faint,
      );
      if (known) {
        const color = read ? colors.ink : colors.muted;
        pen.text(String(bit), x + cell / 2, y + tall / 2 + 1, color);
      }
    }
  }
}

export function drawSpeaker(pen: Pen, time: number, key: ToneKey) {
  const { height, colors } = pen;
  const open = speakerState(key) === "open";
  pen.curve(
    (x) => height / 2 - (open ? height * 0.4 * talk(instant(pen, time, x)) : 0),
    open ? colors.ink : colors.muted,
    { width: 1.4 },
  );
}
