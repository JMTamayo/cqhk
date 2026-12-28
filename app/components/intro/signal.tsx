import "./signal.css";

/** Every drawing of a card shares this frame, in the units of its viewBox. */
export const antennas = { left: { x: 44, y: 94 }, right: { x: 596, y: 94 } };

/** The color of a signal: orange for HK4ABC and blue for HK3XYZ. */
export type SignalColor = "orange" | "accent";

const strokes = { orange: "stroke-orange", accent: "stroke-accent" };
const fills = { orange: "fill-orange", accent: "fill-accent" };

const bars = [17, 25, 33, 41, 49];

type HandheldProps = {
  side: "left" | "right";
  /**
   * The screen lights up in the color of the signal the radio sends or
   * receives. Each class says when, with an animation of its opacity.
   */
  screens: { className: string; color: SignalColor }[];
};

/**
 * A handheld radio. drawings/handheld.ts, in the voice modes module, draws
 * the same one on a canvas.
 */
export function Handheld({ side, screens }: HandheldProps) {
  const left = side === "left" ? 30 : 540;
  const antenna = antennas[side];
  return (
    <g className="stroke-heading">
      <path d={`M${antenna.x} 140 V96`} strokeWidth={3.5} />
      <circle
        className="fill-heading"
        cx={antenna.x}
        cy={antenna.y}
        r={3.5}
        strokeWidth={2}
      />
      <rect x={left} y={140} width={70} height={104} rx={8} strokeWidth={3.5} />
      <rect
        x={side === "left" ? left - 5 : left + 70}
        y={166}
        width={5}
        height={24}
        rx={1.5}
        strokeWidth={2}
      />
      <rect
        x={left + 10}
        y={152}
        width={50}
        height={30}
        rx={3}
        strokeWidth={2.5}
      />
      {screens.map(({ className, color }) => (
        <g key={className} className={`signal-glow stroke-none ${className}`}>
          <rect
            className={fills[color]}
            x={left + 11.5}
            y={153.5}
            width={47}
            height={27}
            rx={2}
          />
          <g className="fill-panel">
            {bars.map((x) => (
              <rect
                key={x}
                className="signal-bar"
                x={left + x}
                y={158}
                width={4}
                height={18}
                rx={1}
              />
            ))}
          </g>
        </g>
      ))}
      <path d={`M${left + 16} 204 H${left + 54}`} strokeWidth={3} />
      <path d={`M${left + 16} 218 H${left + 54}`} strokeWidth={3} />
    </g>
  );
}

/** The dotted way a signal follows. */
export function SignalPath({ d }: { d: string }) {
  return (
    <path
      className="stroke-on-panel-soft"
      d={d}
      strokeDasharray="3 6"
      opacity=".35"
      strokeWidth={2}
    />
  );
}

type PulseProps = {
  d: string;
  color: SignalColor;
  /** Second of the loop when it leaves. */
  at: number;
  /** Runs the path from its end to its start. */
  back?: boolean;
};

/** A piece of signal that runs along a path in two seconds. */
export function Pulse({ d, color, at, back = false }: PulseProps) {
  return (
    <path
      className={`signal-pulse ${back ? "signal-back" : ""} ${strokes[color]}`}
      style={{ animationDelay: `${at}s` }}
      d={d}
      pathLength={100}
      strokeDasharray="22 200"
      strokeWidth={4.5}
    />
  );
}

type RingProps = {
  x: number;
  y: number;
  r?: number;
  color: SignalColor;
  at: number;
};

/** The ring of an antenna when a signal leaves it or reaches it. */
export function Ring({ x, y, r = 18, color, at }: RingProps) {
  return (
    <circle
      className={`signal-ring ${strokes[color]}`}
      style={{ animationDelay: `${at}s` }}
      cx={x}
      cy={y}
      r={r}
      strokeWidth={2.5}
    />
  );
}
