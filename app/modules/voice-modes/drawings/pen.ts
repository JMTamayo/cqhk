/** Theme colors, resolved to values a canvas understands. */
export type Palette = {
  ink: string;
  muted: string;
  /** `muted` for drawings on a panel, which is lighter in the dark theme. */
  panelMuted: string;
  faint: string;
  surface: string;
  panel: string;
  am: string;
  fm: string;
  digital: string;
  danger: string;
};

const tokens = {
  ink: "--color-heading",
  muted: "--color-muted",
  panelMuted: "--color-on-panel-soft",
  surface: "--color-surface",
  panel: "--color-panel",
  am: "--color-orange",
  fm: "--color-purple",
  digital: "--color-accent",
  danger: "--color-danger",
} as const;

/**
 * Reads the palette through an element: the tokens use light-dark(), which
 * only turns into a color when it is applied to a real property.
 */
export function readPalette(probe: HTMLElement): Palette {
  const color = (token: string) => {
    probe.style.color = `var(${token})`;
    return getComputedStyle(probe).color;
  };
  const muted = color(tokens.muted);
  const palette = {
    muted,
    faint: muted.replace(/^rgb\((.*)\)$/, "rgba($1, 0.4)"),
    panelMuted: color(tokens.panelMuted),
    surface: color(tokens.surface),
    panel: color(tokens.panel),
    am: color(tokens.am),
    fm: color(tokens.fm),
    digital: color(tokens.digital),
    danger: color(tokens.danger),
    // Last, so the probe is left with it and a theme change can be noticed.
    ink: color(tokens.ink),
  };
  return palette;
}

type TextOptions = {
  align?: CanvasTextAlign;
  bold?: boolean;
};

const font = '"B612 Mono", ui-monospace, monospace';

/** A canvas in CSS pixels with the few strokes the drawings need. */
export class Pen {
  constructor(
    readonly context: CanvasRenderingContext2D,
    readonly width: number,
    readonly height: number,
    readonly colors: Palette,
  ) {}

  /** A curve given by its height at each x. */
  curve(
    y: (x: number) => number,
    color: string,
    {
      width = 2,
      from = 0,
      to = this.width,
      dash = [] as number[],
      alpha = 1,
    } = {},
  ) {
    const c = this.context;
    c.save();
    c.setLineDash(dash);
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    for (let x = from; x <= to; x += 0.5) c.lineTo(x, y(x));
    c.stroke();
    c.restore();
  }

  /** A curve given by its x at each height, for signals that flow down. */
  fall(
    x: (y: number) => number,
    from: number,
    to: number,
    color: string,
    width: number,
  ) {
    const c = this.context;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    for (let y = from; y <= to; y++) c.lineTo(x(y), y);
    c.stroke();
  }

  line(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    color: string,
    { width = 1, dash = [] as number[] } = {},
  ) {
    const c = this.context;
    c.save();
    c.setLineDash(dash);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x0, y0);
    c.lineTo(x1, y1);
    c.stroke();
    c.restore();
  }

  fill(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
    alpha = 1,
  ) {
    const c = this.context;
    c.save();
    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.fillRect(x, y, width, height);
    c.restore();
  }

  outline(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
    { width: lineWidth = 1, dash = [] as number[] } = {},
  ) {
    const c = this.context;
    c.save();
    c.setLineDash(dash);
    c.strokeStyle = color;
    c.lineWidth = lineWidth;
    c.strokeRect(x, y, width, height);
    c.restore();
  }

  dot(x: number, y: number, radius: number, color: string) {
    const c = this.context;
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, radius, 0, 2 * Math.PI);
    c.fill();
  }

  ring(
    x: number,
    y: number,
    radius: number,
    color: string,
    { width = 1, alpha = 1 } = {},
  ) {
    const c = this.context;
    c.save();
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.arc(x, y, radius, 0, 2 * Math.PI);
    c.stroke();
    c.restore();
  }

  text(
    text: string,
    x: number,
    y: number,
    color: string,
    { align = "center", bold = false }: TextOptions = {},
  ) {
    const c = this.context;
    c.font = bold ? `bold 13px ${font}` : `12px ${font}`;
    c.textAlign = align;
    c.textBaseline = "middle";
    c.fillStyle = color;
    c.fillText(text, x, y);
  }

  /** Runs `draw` so that only the inside of a rectangle is painted. */
  clip(x: number, y: number, width: number, height: number, draw: () => void) {
    const c = this.context;
    c.save();
    c.beginPath();
    c.rect(x, y, width, height);
    c.clip();
    draw();
    c.restore();
  }
}

/** A cleared pen for a canvas, or nothing when it is off screen. */
export function penFor(
  canvas: HTMLCanvasElement,
  colors: Palette,
): Pen | undefined {
  const { clientWidth: width, clientHeight: height } = canvas;
  if (!width || !height) return undefined;
  const { top, bottom } = canvas.getBoundingClientRect();
  if (bottom < -100 || top > window.innerHeight + 100) return undefined;

  const scale = Math.min(2, window.devicePixelRatio || 1);
  const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const context = canvas.getContext("2d");
  if (!context) return undefined;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);
  context.lineJoin = "round";
  return new Pen(context, width, height, colors);
}

/** Wave units per pixel: small screens show less of the wave, not a tighter one. */
export const unitsPerPixel = (width: number) =>
  Math.max(560, Math.min(1360, width * 1.9)) / width;
