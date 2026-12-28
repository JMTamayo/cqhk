import { type ReactNode, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { IntroCard } from "~/components/intro/IntroCard";
import { ranges } from "../allocations";
import { talkRanges } from "../bands";
import { prefersReducedMotion, useCanvas } from "../drawings/canvas";
import { drawChirp } from "../drawings/chirp";
import { useFormat } from "../format";
import { useChosenRange } from "./layout";

/** The opening: a wave that tightens, over the ranges where people talk. */
export function SpectrumIntro({ children }: { children: ReactNode }) {
  const { t } = useTranslation("spectrum");
  return (
    <IntroCard
      wide
      title={{ lead: t("hero.title.lead"), accent: t("hero.title.accent") }}
      accentClass="text-orange"
      scene={
        <>
          <Chirp />
          <Doors />
        </>
      }
    >
      <div className="text-[17px] leading-relaxed text-text">{children}</div>
    </IntroCard>
  );
}

function Chirp() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paint = useCanvas(canvas, (surface) =>
    drawChirp(
      surface,
      prefersReducedMotion() ? undefined : performance.now() / 1000,
    ),
  );

  // It only moves while it is on screen.
  useEffect(() => {
    if (!canvas.current) return;
    let request = 0;
    const loop = () => {
      paint.current();
      if (!prefersReducedMotion()) request = requestAnimationFrame(loop);
    };
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      if (entry.isIntersecting) loop();
    });
    view.observe(canvas.current);
    return () => {
      view.disconnect();
      cancelAnimationFrame(request);
    };
  }, [paint]);

  return (
    <div aria-hidden="true">
      <canvas ref={canvas} className="block h-[170px] w-full" />
    </div>
  );
}

/** HF, VHF and UHF: each one leads to how far its signal goes. */
function Doors() {
  const { t } = useTranslation("spectrum");
  const { rangeUnit } = useFormat();
  const { setRange } = useChosenRange();
  return (
    <div className="mt-5 flex border-t border-heading/15">
      {talkRanges.map((id) => {
        const range = ranges.find((each) => each.id === id);
        if (!range) return null;
        return (
          // biome-ignore lint/a11y/useValidAnchor: it does lead to that section, with the range chosen
          <a
            key={id}
            href="#reach"
            onClick={() => setRange(id)}
            className="min-h-[84px] min-w-0 flex-1 border-r border-heading/15 px-[clamp(0.75rem,3vw,3rem)] py-3.5 last:border-r-0 hover:bg-heading/7 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-accent"
          >
            <strong className="block text-2xl leading-tight">
              {id.toUpperCase()}
            </strong>
            <span className="mt-0.5 block text-[15px] leading-tight text-on-panel-soft">
              {rangeUnit(range.from, range.to, range.unit)}
            </span>
            <span className="mt-1 block text-[15px] leading-tight text-text">
              {t(`hero.${id}`)}
            </span>
          </a>
        );
      })}
    </div>
  );
}
