import { type RefObject, useEffect, useRef } from "react";

export type Surface = {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Turns a color token into a value a canvas understands. */
  color: (token: string) => string;
};

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A cleared canvas, in CSS pixels, or nothing while it has no size. */
function surfaceOf(canvas: HTMLCanvasElement): Surface | undefined {
  const { clientWidth: width, clientHeight: height } = canvas;
  const context = canvas.getContext("2d");
  if (!width || !height || !context) return undefined;

  const scale = Math.min(2, window.devicePixelRatio || 1);
  const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.globalAlpha = 1;
  context.clearRect(0, 0, width, height);
  return {
    context,
    width,
    height,
    // The tokens use light-dark(), which only turns into a color when it is
    // applied to a real property.
    color: (token) => {
      canvas.style.color = `var(${token})`;
      return getComputedStyle(canvas).color;
    },
  };
}

/**
 * Keeps a canvas painted: after every render, and when its size, the theme or
 * the fonts change. Returns how to paint it again, for animations.
 */
export function useCanvas(
  canvas: RefObject<HTMLCanvasElement | null>,
  draw: (surface: Surface) => void,
): RefObject<() => void> {
  const latest = useRef(draw);
  const paint = useRef(() => {
    const surface = canvas.current && surfaceOf(canvas.current);
    if (surface) latest.current(surface);
  });

  useEffect(() => {
    latest.current = draw;
    paint.current();
  });

  useEffect(() => {
    if (!canvas.current) return;
    const repaint = () => paint.current();
    const size = new ResizeObserver(repaint);
    size.observe(canvas.current);
    // The theme button writes data-theme; otherwise the system decides.
    const theme = new MutationObserver(repaint);
    theme.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
    });
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    system.addEventListener("change", repaint);
    document.fonts.ready.then(repaint);
    return () => {
      size.disconnect();
      theme.disconnect();
      system.removeEventListener("change", repaint);
    };
  }, [canvas]);

  return paint;
}
