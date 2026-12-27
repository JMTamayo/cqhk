import { useTranslation } from "react-i18next";
import { between, useRemembered } from "~/features/memory/useRemembered";
import { useLocale } from "~/i18n/locale";
import {
  dialFrequency,
  drawDial,
  drawMismatch,
  drawMismatchVoice,
  drawWidths,
  fmWidths,
  type Width,
} from "../drawings/widths";
import { Card, Choice, Row, Slider } from "./controls";
import { Lane, Scene } from "./Scene";

/** The dial from above: the tuned signal swings inside its own strip. */
export function DialLab() {
  const { t } = useTranslation("voice-modes");
  const labels = { yours: t("dial.yours"), other: t("dial.other") };
  return (
    <Card>
      <Lane
        title={t("dial.title")}
        note={t("dial.note")}
        label={t("dial.drawing")}
        height="h-[290px]"
        draw={(pen, time) => drawDial(pen, time, labels)}
        reading={(time) => `${dialFrequency(time).toFixed(3)} MHz`}
      />
    </Card>
  );
}

/** A broadcast station, Wide and Narrow on the same scale. */
export function WidthLab() {
  const { t } = useTranslation("voice-modes");
  const locale = useLocale();
  const [zoom, setZoom] = useRemembered<number>("voice-modes.widths.zoom", 0, {
    valid: between(0, 100),
  });
  const labels = {
    centre: t("widths.centre"),
    rows: fmWidths.map(({ id, channel }) => ({
      name: t(`widths.${id}`),
      channel: `${channel.toLocaleString(locale)} kHz`,
    })),
  };
  return (
    <Card>
      <Row>
        <Slider
          label={t("widths.zoom")}
          value={zoom}
          onChange={setZoom}
          ends={[t("widths.far"), t("widths.near")]}
        />
      </Row>
      <Scene
        label={t("widths.drawing")}
        height="h-90"
        draw={(pen, time) => drawWidths(pen, time, zoom, labels)}
      />
    </Card>
  );
}

const widthOptions = [
  { value: "wide", label: "Wide" },
  { value: "narrow", label: "Narrow" },
] as const;

const isWidth = (value: Width) => value === "wide" || value === "narrow";

/** What happens when two radios are set to different widths. */
export function MismatchLab() {
  const { t } = useTranslation("voice-modes");
  const [sent, setSent] = useRemembered<Width>(
    "voice-modes.mismatch.sent",
    "wide",
    { valid: isWidth },
  );
  const [set, setSet] = useRemembered<Width>(
    "voice-modes.mismatch.set",
    "narrow",
    { valid: isWidth },
  );
  const result = sent === set ? "good" : sent === "wide" ? "broken" : "quiet";
  return (
    <Card>
      <Row>
        <Choice
          label={t("mismatch.sent")}
          options={widthOptions}
          value={sent}
          onChange={setSent}
        />
        <Choice
          label={t("mismatch.set")}
          options={widthOptions}
          value={set}
          onChange={setSet}
        />
      </Row>
      <Lane
        title={t("mismatch.signal")}
        note={t("mismatch.signalNote")}
        label={t("mismatch.signalDrawing")}
        height="h-[110px]"
        draw={(pen, time) => drawMismatch(pen, time, sent, set)}
      />
      <Lane
        title={t("mismatch.heard")}
        note={t("analog.dashed")}
        label={t("mismatch.heardDrawing")}
        height="h-18"
        draw={(pen, time) => drawMismatchVoice(pen, time, sent, set)}
      />
      <p aria-live="polite" className="min-h-[3.2em] leading-relaxed">
        <strong className="text-heading">
          {t(`mismatch.${result}.title`)}.
        </strong>{" "}
        {t(`mismatch.${result}.text`)}
      </p>
    </Card>
  );
}
