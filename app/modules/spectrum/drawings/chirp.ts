import type { Surface } from "./canvas";

/**
 * One wave that tightens from left to right, as it does from HF to UHF, with a
 * light that walks along it every nine seconds. `time` is in seconds; without
 * it the wave is still and lit whole.
 */
export function drawChirp(surface: Surface, time: number | undefined) {
  const { context: c, width, height, color } = surface;
  const narrow = width < 500;
  // The first wave and the last one, in pixels.
  const first = Math.min(width * 0.42, 420);
  const last = narrow ? 7 : 10;
  const growth = Math.log(first / last);
  const turns = (2 * Math.PI * width) / (first * growth);
  const phase = (time ?? 0) * 1.6;

  c.lineWidth = narrow ? 2.5 : 3.5;
  c.lineJoin = "round";
  c.beginPath();
  for (let x = 0; x <= width; x += 0.75) {
    const turn = turns * (Math.exp((growth * x) / width) - 1) - phase;
    c.lineTo(x, height / 2 - (height / 2 - 4) * Math.sin(turn));
  }

  const lit = color("--color-orange");
  if (time === undefined) {
    c.strokeStyle = lit;
    c.stroke();
    return;
  }
  c.strokeStyle = color("--color-on-panel-soft");
  c.globalAlpha = 0.45;
  c.stroke();
  c.globalAlpha = 1;

  const at = ((time % 9) / 9) * 1.5 - 0.25;
  const light = c.createLinearGradient(
    (at - 0.25) * width,
    0,
    (at + 0.25) * width,
    0,
  );
  const clear = lit.replace(/^rgb\((.*)\)$/, "rgba($1, 0)");
  light.addColorStop(0, clear);
  light.addColorStop(0.35, lit);
  light.addColorStop(0.65, lit);
  light.addColorStop(1, clear);
  c.strokeStyle = light;
  c.stroke();
}
