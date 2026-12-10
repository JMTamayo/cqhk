import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import "./hero.css";

/** Signal paths: handheld A to the repeater, and the repeater to handheld B. */
const p1 =
  "M52.0 90.0 L54.9 90.5 L57.9 91.3 L60.8 91.2 L63.6 89.9 L66.2 87.6 L68.9 85.4 L71.7 84.4 L74.7 85.1 L77.8 87.5 L80.9 90.3 L84.0 91.9 L86.8 91.4 L89.5 88.6 L92.0 84.5 L94.5 81.0 L97.3 79.7 L100.3 81.2 L103.6 84.9 L106.8 89.0 L110.0 91.4 L112.8 90.7 L115.3 86.9 L117.7 81.7 L120.2 77.3 L123.0 75.7 L126.0 77.7 L129.4 82.3 L132.7 87.3 L135.9 90.1 L138.7 89.4 L141.2 85.1 L143.5 79.2 L145.9 74.2 L148.7 72.4 L151.8 74.6 L155.1 79.7 L158.5 85.1 L161.7 88.4 L164.5 87.6 L167.0 83.1 L169.3 76.8 L171.7 71.5 L174.4 69.6 L177.5 71.8 L180.9 77.0 L184.3 82.7 L187.5 86.1 L190.4 85.4 L192.8 80.9 L195.1 74.6 L197.5 69.3 L200.2 67.3 L203.3 69.4 L206.7 74.5 L210.1 80.0 L213.3 83.2 L216.1 82.7 L218.6 78.5 L221.0 72.5 L223.4 67.5 L226.1 65.6 L229.2 67.5 L232.5 72.0 L235.8 77.0 L239.0 79.9 L241.9 79.4 L244.4 75.7 L246.8 70.5 L249.3 66.2 L252.0 64.5 L255.1 66.0 L258.3 69.7 L261.6 73.7 L264.7 76.0 L267.5 75.6 L270.1 72.6 L272.6 68.6 L275.2 65.2 L278.0 64.0 L281.0 65.0 L284.1 67.6 L287.3 70.1 L290.3 71.4 L293.1 70.9 L295.8 69.0 L298.5 66.7 L301.2 65.1 L304.1 64.7 L307.0 65.3 L310.0 66.0";
const p2 =
  "M330.0 66.0 L332.8 67.0 L335.6 68.3 L338.4 68.8 L341.4 68.0 L344.4 66.3 L347.5 64.6 L350.4 64.1 L353.2 65.4 L355.8 68.3 L358.4 71.6 L361.1 73.8 L364.0 73.8 L367.1 71.5 L370.3 68.0 L373.5 65.0 L376.4 64.2 L379.1 66.3 L381.6 70.5 L384.1 75.1 L386.7 78.0 L389.6 77.9 L392.8 74.7 L396.1 70.0 L399.4 66.1 L402.4 65.1 L405.0 67.6 L407.4 72.7 L409.8 78.2 L412.4 81.6 L415.3 81.4 L418.5 77.7 L421.9 72.3 L425.3 67.8 L428.3 66.5 L430.9 69.3 L433.3 74.9 L435.6 80.9 L438.1 84.6 L441.1 84.4 L444.3 80.5 L447.7 74.7 L451.1 69.9 L454.1 68.5 L456.7 71.3 L459.1 77.0 L461.4 83.2 L463.9 87.1 L466.8 87.0 L470.1 83.1 L473.5 77.3 L476.9 72.5 L479.9 71.1 L482.5 73.7 L484.9 79.3 L487.2 85.3 L489.8 89.1 L492.7 89.1 L495.9 85.4 L499.3 80.0 L502.6 75.5 L505.6 74.2 L508.3 76.5 L510.7 81.6 L513.1 87.1 L515.7 90.6 L518.5 90.6 L521.7 87.4 L525.1 82.8 L528.3 79.0 L531.3 77.8 L534.0 79.8 L536.5 84.1 L539.0 88.6 L541.6 91.5 L544.5 91.6 L547.6 89.1 L550.8 85.6 L554.0 82.8 L556.9 82.1 L559.7 83.7 L562.3 86.8 L564.9 89.9 L567.6 91.7 L570.5 91.7 L573.5 90.3 L576.6 88.5 L579.6 87.5 L582.4 87.7 L585.2 88.8 L588.0 90.0";

/**
 * Home hero: a short QSO on loop. HK4ABC calls CQ (orange), the repeater
 * relays it, HK3XYZ answers (sky) and the reply travels back, while the log
 * types out what each station says. The `qso-*` animations live in hero.css,
 * share one 12 s timeline and stop for visitors who prefer reduced motion.
 */
export function Hero() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="hero-title"
      className="flex flex-wrap items-center gap-x-10 gap-y-7 overflow-hidden bg-primary px-[clamp(1.5rem,3.6vw,5rem)] py-[clamp(2rem,3.4vw,4.5rem)] text-on-primary"
    >
      <div className="min-w-0 flex-[1_1_360px]">
        <h2
          id="hero-title"
          className="text-[clamp(2.5rem,4.6vw,6rem)] leading-[1.02] font-extrabold tracking-tight"
        >
          {t("home.titleLead")}
          <br />
          {t("home.titleIn")}{" "}
          <span className="text-accent-on-primary">{t("home.place")}</span>
        </h2>
        <div className="mt-6 flex min-h-[52px] flex-col gap-2 border border-on-primary/20 px-4 py-3.5 font-mono text-[clamp(0.875rem,0.95vw,1.125rem)] leading-normal">
          <LogLine
            className="qso-l1"
            typeClass="qso-t1"
            station="HK4ABC"
            stationClass="text-accent-on-primary"
            text={t("home.call")}
          />
          <LogLine
            className="qso-l2"
            typeClass="qso-t2"
            station="HK3XYZ"
            stationClass="text-sky-on-primary"
            text={t("home.answer")}
          />
        </div>
      </div>
      <QsoScene />
    </section>
  );
}

/** One transmission in the log; its text is typed out by CSS. */
function LogLine({
  className,
  typeClass,
  station,
  stationClass,
  text,
}: {
  className: string;
  typeClass: string;
  station: string;
  stationClass: string;
  text: string;
}) {
  return (
    <p className={`flex items-baseline gap-2.5 ${className}`}>
      <span className={`flex-none font-bold ${stationClass}`}>{station}</span>
      <span
        className={`qso-type ${typeClass}`}
        style={{ "--n": [...text].length } as CSSProperties}
      >
        {text}
      </span>
    </p>
  );
}

/** Handheld A, the repeater tower and handheld B (decorative). */
function QsoScene() {
  return (
    <svg
      viewBox="0 0 640 260"
      aria-hidden="true"
      className="h-auto max-w-[960px] min-w-0 flex-[1.3_1_420px] overflow-visible max-md:order-first"
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          className="stroke-on-primary-soft"
          d={p1}
          strokeDasharray="3 6"
          opacity=".35"
          strokeWidth={2}
        />
        <path
          className="stroke-on-primary-soft"
          d={p2}
          strokeDasharray="3 6"
          opacity=".35"
          strokeWidth={2}
        />
        <path className="stroke-on-primary" d="M44 140 V96" strokeWidth={3.5} />
        <circle
          className="stroke-on-primary fill-on-primary"
          cx={44}
          cy={94}
          r={3.5}
          strokeWidth={2}
        />
        <rect
          className="stroke-on-primary"
          x={30}
          y={140}
          width={70}
          height={104}
          rx={8}
          strokeWidth={3.5}
        />
        <rect
          className="stroke-on-primary"
          x={25}
          y={166}
          width={5}
          height={24}
          rx={1.5}
          strokeWidth={2}
        />
        <rect
          className="stroke-on-primary"
          x={40}
          y={152}
          width={50}
          height={30}
          rx={3}
          strokeWidth={2.5}
        />
        <rect
          className="qso-glow qso-sa fill-accent-on-primary"
          x={41.5}
          y={153.5}
          width={47}
          height={27}
          rx={2}
        />
        <rect
          className="qso-glow qso-sa2 fill-sky-on-primary"
          x={41.5}
          y={153.5}
          width={47}
          height={27}
          rx={2}
        />
        <g className="qso-vu qso-va">
          <rect
            className="qso-bar fill-primary"
            x={47}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
          <rect
            className="qso-bar fill-primary"
            x={55}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
          <rect
            className="qso-bar fill-primary"
            x={63}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
          <rect
            className="qso-bar fill-primary"
            x={71}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
          <rect
            className="qso-bar fill-primary"
            x={79}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
        </g>
        <path className="stroke-on-primary" d="M46 204 H84" strokeWidth={3} />
        <path className="stroke-on-primary" d="M46 218 H84" strokeWidth={3} />
        <path
          className="stroke-on-primary"
          d="M596 140 V96"
          strokeWidth={3.5}
        />
        <circle
          className="stroke-on-primary fill-on-primary"
          cx={596}
          cy={94}
          r={3.5}
          strokeWidth={2}
        />
        <rect
          className="stroke-on-primary"
          x={540}
          y={140}
          width={70}
          height={104}
          rx={8}
          strokeWidth={3.5}
        />
        <rect
          className="stroke-on-primary"
          x={610}
          y={166}
          width={5}
          height={24}
          rx={1.5}
          strokeWidth={2}
        />
        <rect
          className="stroke-on-primary"
          x={550}
          y={152}
          width={50}
          height={30}
          rx={3}
          strokeWidth={2.5}
        />
        <rect
          className="qso-glow qso-sb fill-sky-on-primary"
          x={551.5}
          y={153.5}
          width={47}
          height={27}
          rx={2}
        />
        <rect
          className="qso-glow qso-sb2 fill-accent-on-primary"
          x={551.5}
          y={153.5}
          width={47}
          height={27}
          rx={2}
        />
        <g className="qso-vu qso-vb">
          <rect
            className="qso-bar fill-primary"
            x={557}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
          <rect
            className="qso-bar fill-primary"
            x={565}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
          <rect
            className="qso-bar fill-primary"
            x={573}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
          <rect
            className="qso-bar fill-primary"
            x={581}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
          <rect
            className="qso-bar fill-primary"
            x={589}
            y={158}
            width={4}
            height={18}
            rx={1}
          />
        </g>
        <path className="stroke-on-primary" d="M556 204 H594" strokeWidth={3} />
        <path className="stroke-on-primary" d="M556 218 H594" strokeWidth={3} />
        <path
          className="stroke-on-primary"
          d="M282 246 L320 76 L358 246"
          strokeWidth={3.5}
        />
        <path
          className="stroke-on-primary"
          d="M300 160 H340"
          strokeWidth={2.5}
        />
        <path
          className="stroke-on-primary"
          d="M292 194 H348"
          strokeWidth={2.5}
        />
        <path
          className="stroke-on-primary"
          d="M286 222 H354"
          strokeWidth={2.5}
        />
        <path
          className="stroke-on-primary"
          d="M300 160 L348 194"
          strokeWidth={2.5}
        />
        <path
          className="stroke-on-primary"
          d="M340 160 L292 194"
          strokeWidth={2.5}
        />
        <path className="stroke-on-primary" d="M320 76 V70" strokeWidth={3.5} />
        <circle
          className="stroke-on-primary"
          cx={320}
          cy={62}
          r={8}
          strokeWidth={3.5}
        />
        <circle
          className="qso-ring qso-ea stroke-accent-on-primary"
          cx={44}
          cy={94}
          r={18}
          strokeWidth={2.5}
        />
        <circle
          className="qso-ring qso-ra stroke-sky-on-primary"
          cx={44}
          cy={94}
          r={18}
          strokeWidth={2.5}
        />
        <circle
          className="qso-ring qso-ta stroke-accent-on-primary"
          cx={320}
          cy={62}
          r={22}
          strokeWidth={2.5}
        />
        <circle
          className="qso-ring qso-tb stroke-sky-on-primary"
          cx={320}
          cy={62}
          r={22}
          strokeWidth={2.5}
        />
        <circle
          className="qso-ring qso-rb stroke-accent-on-primary"
          cx={596}
          cy={94}
          r={18}
          strokeWidth={2.5}
        />
        <circle
          className="qso-ring qso-eb stroke-sky-on-primary"
          cx={596}
          cy={94}
          r={18}
          strokeWidth={2.5}
        />
        <path
          className="qso-pulse qso-a1 stroke-accent-on-primary"
          d={p1}
          pathLength={100}
          strokeDasharray="22 200"
          strokeWidth={4.5}
        />
        <path
          className="qso-pulse qso-a2 stroke-accent-on-primary"
          d={p2}
          pathLength={100}
          strokeDasharray="22 200"
          strokeWidth={4.5}
        />
        <path
          className="qso-pulse qso-b2 stroke-sky-on-primary"
          d={p2}
          pathLength={100}
          strokeDasharray="22 200"
          strokeWidth={4.5}
        />
        <path
          className="qso-pulse qso-b1 stroke-sky-on-primary"
          d={p1}
          pathLength={100}
          strokeDasharray="22 200"
          strokeWidth={4.5}
        />
      </g>
    </svg>
  );
}
