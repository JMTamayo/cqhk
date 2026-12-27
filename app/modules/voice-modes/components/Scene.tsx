import { type ReactNode, useEffect, useRef } from "react";
import { type Pen, penFor } from "../drawings/pen";
import { useStage } from "./Stage";

type SceneProps = {
  /** What the drawing shows, for screen readers. */
  label: string;
  /** Tailwind height, such as `h-32`. */
  height: string;
  draw: (pen: Pen, time: number) => void;
};

/** A canvas that redraws with the stage's clock. */
export function Scene({ label, height, draw }: SceneProps) {
  const { add, redraw } = useStage();
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef(draw);

  // Every render may bring new settings.
  useEffect(() => {
    latest.current = draw;
    redraw();
  });

  useEffect(
    () =>
      add((time, palette) => {
        if (!canvas.current) return;
        const pen = penFor(canvas.current, palette);
        if (pen) latest.current(pen, time);
      }),
    [add],
  );

  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label={label}
      className={`block w-full ${height}`}
    />
  );
}

type LaneProps = SceneProps & {
  title: string;
  note?: ReactNode;
  /** Number that follows the drawing, given the width of its canvas. */
  reading?: (time: number, width: number) => string;
};

/** A drawing with its title, an explanation and maybe a live number. */
export function Lane({ title, note, reading, ...scene }: LaneProps) {
  const { add } = useStage();
  const box = useRef<HTMLDivElement>(null);
  const output = useRef<HTMLSpanElement>(null);
  const latest = useRef(reading);

  useEffect(() => {
    latest.current = reading;
  });

  // Written straight to the page: rendering 30 times a second is wasteful.
  useEffect(
    () =>
      add((time) => {
        if (!latest.current || !box.current || !output.current) return;
        const text = latest.current(time, box.current.clientWidth);
        if (output.current.textContent !== text)
          output.current.textContent = text;
      }),
    [add],
  );

  return (
    <div ref={box} className="flex flex-col gap-1.5">
      <p className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 text-sm text-heading">
        <span>
          <strong>{title}</strong>
          {note && <span className="text-muted">: {note}</span>}
        </span>
        {reading && (
          <span
            ref={output}
            className="font-mono text-[13px] text-muted-strong tabular-nums"
          />
        )}
      </p>
      <Scene {...scene} />
    </div>
  );
}
