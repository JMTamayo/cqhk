import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { type Band, bands, wavelength } from "../bands";
import { prefersReducedMotion, useCanvas } from "../drawings/canvas";
import { drawWavelength } from "../drawings/wavelength";
import { useFormat } from "../format";

const tokens: Record<Band["permission"], string> = {
  free: "--color-accent",
  permit: "--color-purple",
  license: "--color-orange",
};

/** The wave of a band beside things of known size, in a drawing and in words. */
export function Wavelength({ band }: { band: Band }) {
  const { t } = useTranslation("spectrum");
  const { wave } = useFormat();
  const canvas = useRef<HTMLCanvasElement>(null);
  const index = bands.indexOf(band);
  // Where the drawing is on the list of bands: between two while it moves.
  const position = useRef(index);

  const paint = useCanvas(canvas, (surface) => {
    const at = position.current;
    const before = bands[Math.floor(at)];
    const after = bands[Math.ceil(at)];
    const part = at - Math.floor(at);
    const mhz = before.middle ** (1 - part) * after.middle ** part;
    drawWavelength(surface, wavelength(mhz), tokens[band.permission], {
      size: wave(mhz),
      things: {
        field: t("talk.things.field"),
        bus: t("talk.things.bus"),
        bicycle: t("talk.things.bicycle"),
        shoe: t("talk.things.shoe"),
      },
    });
  });

  // Zooms from the last band to this one, passing by those in between.
  useEffect(() => {
    const from = position.current;
    if (from === index) return;
    if (prefersReducedMotion()) {
      position.current = index;
      paint.current();
      return;
    }
    const start = performance.now();
    let request = 0;
    const step = (now: number) => {
      const done = Math.max(0, Math.min(1, (now - start) / 600));
      position.current =
        done === 1 ? index : from + (index - from) * (1 - (1 - done) ** 3);
      paint.current();
      if (done < 1) request = requestAnimationFrame(step);
    };
    request = requestAnimationFrame(step);
    return () => cancelAnimationFrame(request);
  }, [index, paint]);

  const [size, unit] = band.size?.split(" ") ?? [];
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <canvas
        ref={canvas}
        role="img"
        aria-label={t("talk.drawing")}
        className="block h-56 w-full"
      />
      <figcaption className="min-h-[3.2em] leading-[1.6] text-text @min-[600px]:min-h-[4.8em] @min-[840px]:min-h-[3.2em]">
        <strong className="text-heading">
          {t("talk.size", { size: wave(band.middle) })}
        </strong>
        : {t(`bands.${band.id}.like`)}.
        {unit === "m" && ` ${t("talk.nickname", { size })}`}
      </figcaption>
    </figure>
  );
}
