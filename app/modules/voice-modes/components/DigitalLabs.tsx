import { Check, X } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { between, useRemembered } from "~/features/memory/useRemembered";
import { useLocale } from "~/i18n/locale";
import {
  type DmrSettings,
  drawReadSymbols,
  drawSentSymbols,
  drawSlots,
  drawVocoder,
  repeaterColor,
  slotTalkgroups,
} from "../drawings/digital";
import { bitErrorRate } from "../signal";
import { Card, Choice, Row, Slider } from "./controls";
import { Lane } from "./Scene";

/** The vocoder: pieces of voice turned into bits. */
export function VocoderLab() {
  const { t } = useTranslation("voice-modes");
  return (
    <Card>
      <Lane
        title={t("vocoder.title")}
        note={t("vocoder.note")}
        label={t("vocoder.drawing")}
        height="h-51"
        draw={drawVocoder}
      />
    </Card>
  );
}

/** Bits sent as four frequencies, and misread when there is noise. */
export function SymbolLab() {
  const { t } = useTranslation("voice-modes");
  const locale = useLocale();
  const [noise, setNoise] = useRemembered<number>(
    "voice-modes.symbols.noise",
    12,
    {
      valid: between(0, 100),
    },
  );
  const errors = useMemo(() => bitErrorRate(noise / 100), [noise]);
  const verdict =
    errors < 0.002 ? "clean" : errors <= 0.05 ? "corrected" : "broken";
  return (
    <Card>
      <Row>
        <Slider label={t("symbols.noise")} value={noise} onChange={setNoise} />
      </Row>
      <Lane
        title={t("symbols.sent")}
        note={t("symbols.sentNote")}
        label={t("symbols.sentDrawing")}
        height="h-[134px]"
        draw={drawSentSymbols}
      />
      <Lane
        title={t("symbols.read")}
        note={t("symbols.readNote")}
        label={t("symbols.readDrawing")}
        height="h-38"
        draw={(pen, time) => drawReadSymbols(pen, time, noise / 100)}
      />
      <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[15px]">
        <span>
          {t("symbols.errors")}:{" "}
          <strong className="tabular-nums">
            {errors.toLocaleString(locale, {
              style: "percent",
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
          </strong>
        </span>
        <strong aria-live="polite" className="text-heading">
          {t(`symbols.${verdict}`)}
        </strong>
      </p>
    </Card>
  );
}

/** DMR: color code, slot and talkgroup must all match. */
export function DmrLab() {
  const { t } = useTranslation("voice-modes");
  const [settings, setSettings] = useRemembered<DmrSettings>(
    "voice-modes.dmr",
    { color: 1, slot: 1, talkgroup: 10 },
    {
      valid: ({ color, slot, talkgroup }) =>
        [1, 2].includes(color) &&
        slot in slotTalkgroups &&
        [10, 20].includes(talkgroup),
    },
  );
  const speaking = slotTalkgroups[settings.slot];
  const colorMatches = settings.color === repeaterColor;
  const groupMatches = settings.talkgroup === speaking;
  const change = (next: Partial<DmrSettings>) =>
    setSettings({ ...settings, ...next });

  return (
    <Card>
      <Row>
        <Choice
          label={t("dmr.color")}
          options={[
            { value: 1, label: "1" },
            { value: 2, label: "2" },
          ]}
          value={settings.color}
          onChange={(color) => change({ color })}
        />
        <Choice
          label="Slot"
          options={[
            { value: 1, label: "1" },
            { value: 2, label: "2" },
          ]}
          value={settings.slot}
          onChange={(slot) => change({ slot })}
        />
        <Choice
          label="Talkgroup"
          options={[
            { value: 10, label: "10" },
            { value: 20, label: "20" },
          ]}
          value={settings.talkgroup}
          onChange={(talkgroup) => change({ talkgroup })}
        />
      </Row>
      <Lane
        title={t("dmr.air")}
        note={t("dmr.airNote")}
        label={t("dmr.airDrawing")}
        height="h-20"
        draw={(pen, time) => drawSlots(pen, time)}
      />
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-2">
        <Match
          name={t("dmr.colorName")}
          detail={t(colorMatches ? "dmr.colorOk" : "dmr.colorBad")}
          matches={colorMatches}
        />
        <Match
          name="Slot"
          detail={t("dmr.slotOk", { slot: settings.slot })}
          matches
        />
        <Match
          name="Talkgroup"
          detail={t(groupMatches ? "dmr.groupOk" : "dmr.groupBad", {
            group: speaking,
          })}
          matches={groupMatches}
        />
      </ul>
      <Lane
        title={t("dmr.heard")}
        note={
          <span aria-live="polite">
            {t(colorMatches && groupMatches ? "dmr.open" : "dmr.silent", {
              group: speaking,
            })}
          </span>
        }
        label={t("dmr.heardDrawing")}
        height="h-20"
        draw={(pen, time) => drawSlots(pen, time, settings)}
      />
    </Card>
  );
}

function Match({
  name,
  detail,
  matches,
}: {
  name: string;
  detail: string;
  matches: boolean;
}) {
  const { t } = useTranslation("voice-modes");
  const Icon = matches ? Check : X;
  return (
    <li
      className={`flex items-center gap-2.5 border bg-bg px-3.5 py-3 ${matches ? "border-accent" : "border-danger"}`}
    >
      <Icon
        size={18}
        strokeWidth={2.5}
        role="img"
        aria-label={t(matches ? "dmr.matches" : "dmr.differs")}
        className={`flex-none ${matches ? "text-accent-text" : "text-danger"}`}
      />
      <span className="flex min-w-0 flex-col leading-snug">
        <strong className="text-[15px] text-heading">{name}</strong>
        <span className="text-[13px] text-muted">{detail}</span>
      </span>
    </li>
  );
}
