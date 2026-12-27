import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRemembered } from "~/features/memory/useRemembered";
import { type Palette, readPalette } from "../drawings/pen";

/** Called on every frame with the seconds the animations have run. */
type Frame = (time: number, palette: Palette) => void;

type StageValue = {
  paused: boolean;
  togglePaused: () => void;
  /** Seconds the animations have run, for event handlers. */
  now: () => number;
  /** Adds something to draw; returns how to remove it. */
  add: (frame: Frame) => () => void;
  /** Draws again even while paused, after a control changes. */
  redraw: () => void;
};

const StageContext = createContext<StageValue | null>(null);

export function useStage(): StageValue {
  const stage = useContext(StageContext);
  if (!stage) throw new Error("useStage needs a <Stage> around it");
  return stage;
}

type Motion = "auto" | "paused" | "running";

/**
 * Runs every animation of the module with one clock, so they can be paused
 * together. They start paused for visitors who prefer reduced motion.
 */
export function Stage({ children }: { children: ReactNode }) {
  const probe = useRef<HTMLSpanElement>(null);
  const frames = useRef(new Set<Frame>());
  const time = useRef(0);
  const stale = useRef(true);
  const [reduced, setReduced] = useState(false);
  // "auto" until the visitor presses the button.
  const [motion, setMotion] = useRemembered<Motion>(
    "voice-modes.motion",
    "auto",
    { valid: (value) => ["auto", "paused", "running"].includes(value) },
  );
  const paused = motion === "auto" ? reduced : motion === "paused";

  const now = useCallback(() => time.current, []);
  const redraw = useCallback(() => {
    stale.current = true;
  }, []);
  const add = useCallback((frame: Frame) => {
    frames.current.add(frame);
    stale.current = true;
    return () => {
      frames.current.delete(frame);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
    }
  }, []);

  useEffect(() => {
    let request = 0;
    let last = 0;
    let palette: Palette | undefined;
    const loop = (timestamp: number) => {
      request = requestAnimationFrame(loop);
      const element = probe.current;
      if (!element || timestamp - last < 24) return;
      const elapsed = Math.min(0.05, (timestamp - last) / 1000);
      last = timestamp;
      // The probe keeps the text color: when it changes, so did the theme.
      if (palette?.ink !== getComputedStyle(element).color) {
        palette = readPalette(element);
        stale.current = true;
      }
      if (paused && !stale.current) return;
      stale.current = false;
      if (!paused) time.current += elapsed;
      for (const frame of frames.current) frame(time.current, palette);
    };
    request = requestAnimationFrame(loop);
    window.addEventListener("resize", redraw);
    window.addEventListener("scroll", redraw, { passive: true });
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("resize", redraw);
      window.removeEventListener("scroll", redraw);
    };
  }, [paused, redraw]);

  const value = useMemo(
    () => ({
      paused,
      togglePaused: () => setMotion(paused ? "running" : "paused"),
      now,
      add,
      redraw,
    }),
    [paused, setMotion, now, add, redraw],
  );

  return (
    <StageContext value={value}>
      <span ref={probe} hidden />
      {children}
    </StageContext>
  );
}
